import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { VideoView, useVideoPlayer, type VideoSource } from 'expo-video';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LEARN_NOW_COURSES } from '../data/courses';
import {
  LESSON_CLIP_DURATION_SEC,
  resolveCourseVideoSource,
  SHARED_COURSE_VIDEO,
} from '../data/videoSources';
import { useLearning } from '../store/learning';
import { LIGHT_THEME, type AppTheme } from '../theme';
import type { Course, Lesson, RootStackParams } from '../types';

type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
};

const QUIZ_BANK: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'What is the primary goal of structured outputs & validation in this module?',
    options: [
      'Eliminate schema drift and verify responses before downstream actions',
      'Disable error handling to speed up initial rendering',
      'Store all raw payloads without typing',
    ],
    answerIndex: 0,
  },
  {
    id: 'q2',
    prompt: 'Which practice best supports reliable review during study sessions?',
    options: [
      'Skipping checkpoints until the final week',
      'Pairing timestamped notes with short recall quizzes',
      'Relying only on unindexed transcripts',
    ],
    answerIndex: 1,
  },
  {
    id: 'q3',
    prompt: 'What passing threshold does LearnNow use for lesson quizzes?',
    options: ['40%', '70%', '100%'],
    answerIndex: 1,
  },
];

function formatDuration(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function LessonScreen({ theme = LIGHT_THEME }: { theme?: AppTheme }) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const route = useRoute<RouteProp<RootStackParams, 'Lesson'>>();

  const completedLessonIds = useLearning((s) => s.completedLessonIds);
  const recordQuizScore = useLearning((s) => s.recordQuizScore);
  const enrollCourse = useLearning((s) => s.enrollCourse);
  const notesByLesson = useLearning((s) => s.notesByLesson);
  const saveLessonNote = useLearning((s) => s.saveLessonNote);
  const updateLessonNote = useLearning((s) => s.updateLessonNote);
  const deleteLessonNote = useLearning((s) => s.deleteLessonNote);

  const primaryTextColor = (theme as AppTheme & { primaryText?: string }).primaryText ?? '#FFFFFF';

  const params = (route.params ?? {}) as { course?: Course; lesson?: Lesson };
  const course: Course = params.course ?? LEARN_NOW_COURSES[0];

  const flatLessons = useMemo(() => {
    const modules = Array.isArray(course.curriculum) ? course.curriculum : [];
    const list: { week: number; weekTitle: string; lesson: Lesson }[] = [];
    modules.forEach((mod) => {
      (mod.lessons ?? []).forEach((lesson) => {
        list.push({ week: mod.week, weekTitle: mod.title, lesson });
      });
    });
    return list;
  }, [course]);

  const initialIndex = useMemo(() => {
    if (!params.lesson) return 0;
    const found = flatLessons.findIndex((item) => item.lesson.id === params.lesson?.id);
    return found >= 0 ? found : 0;
  }, [flatLessons, params.lesson]);

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const currentEntry = flatLessons[currentIndex];
  const currentLesson = currentEntry?.lesson;

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const videoSource = useMemo(
    () => resolveCourseVideoSource(course, currentLesson),
    [course, currentLesson],
  );

  const player = useVideoPlayer(videoSource, (p) => {
    p.loop = false;
    p.timeUpdateEventInterval = 1;
  });

  const [playbackSpeed, setPlaybackSpeed] = useState<0.5 | 1 | 1.5 | 2>(1);
  const [positionSec, setPositionSec] = useState(0);
  const [playerStatus, setPlayerStatus] = useState<string>('idle');
  const [lastErrorMessage, setLastErrorMessage] = useState<string | null>(null);
  const [videoError, setVideoError] = useState(false);
  const activeSourceRef = useRef<VideoSource>(videoSource);

  const lessonKey = currentLesson?.id ?? `${course.id}-lesson-${currentIndex}`;
  const notes = notesByLesson[lessonKey] ?? [];
  const [noteInput, setNoteInput] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  const [quizVisible, setQuizVisible] = useState(false);
  const [quizSecondsLeft, setQuizSecondsLeft] = useState(60);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [reviewAnswers, setReviewAnswers] = useState(false);
  const [pendingAdvanceAfterQuiz, setPendingAdvanceAfterQuiz] = useState(false);

  const durationSec = LESSON_CLIP_DURATION_SEC;
  const passingScore = currentLesson?.quizPassingScore ?? 70;
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < flatLessons.length - 1;

  const loadStream = async (source: VideoSource, autoplay = false) => {
    activeSourceRef.current = source;
    setVideoError(false);
    setLastErrorMessage(null);
    setPlayerStatus('loading');

    try {
      const p = player as unknown as {
        replaceAsync?: (src: VideoSource) => Promise<void>;
        replace: (src: VideoSource) => void;
      };
      if (typeof p.replaceAsync === 'function') {
        await p.replaceAsync(source);
      } else {
        p.replace(source);
      }
      player.timeUpdateEventInterval = 1;
      player.playbackRate = playbackSpeed;
      if (autoplay) {
        player.play();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setLastErrorMessage(msg);
      setVideoError(true);
    }
  };

  useEffect(() => {
    setPositionSec(0);
    setQuizSubmitted(false);
    setReviewAnswers(false);
    setSelectedAnswers({});
    setEditingNoteId(null);
    setNoteInput('');
    void loadStream(videoSource, false);
  }, [currentIndex, videoSource]);

  useEffect(() => {
    try {
      player.playbackRate = playbackSpeed;
    } catch {
      // ignore
    }
  }, [playbackSpeed, player]);

  useEffect(() => {
    const timeSub = player.addListener('timeUpdate', (payload) => {
      if (typeof payload.currentTime === 'number') {
        const clamped = Math.min(payload.currentTime, LESSON_CLIP_DURATION_SEC);
        setPositionSec(clamped);
        if (payload.currentTime >= LESSON_CLIP_DURATION_SEC) {
          try {
            player.pause();
          } catch {
            // ignore
          }
        }
      }
    });

    const statusSub = player.addListener('statusChange', (payload) => {
      const nextStatus = String(payload.status);
      setPlayerStatus(nextStatus);
      if (payload.status === 'error') {
        const errMsg = payload.error?.message ?? 'Local video decode error occurred.';
        setLastErrorMessage(errMsg);
        setVideoError(true);
      }
    });

    return () => {
      timeSub.remove();
      statusSub.remove();
    };
  }, [player]);

  useEffect(() => {
    if (!quizVisible || quizSubmitted) return;
    const timer = setInterval(() => {
      setQuizSecondsLeft((prev) => {
        if (prev <= 1) {
          setQuizSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [quizVisible, quizSubmitted]);

  const moduleStats = useMemo(() => {
    const totalModules = flatLessons.length;
    const completedCount = flatLessons.filter((item) => completedLessonIds[item.lesson.id]).length;
    const remainingCount = Math.max(0, totalModules - completedCount);
    const totalTimeSec = totalModules * LESSON_CLIP_DURATION_SEC;
    const remainingTimeSec = remainingCount * LESSON_CLIP_DURATION_SEC;
    return { totalModules, completedCount, remainingCount, totalTimeSec, remainingTimeSec };
  }, [flatLessons, completedLessonIds]);

  const openQuiz = (advanceOnFinish: boolean) => {
    try {
      player.pause();
    } catch {
      // ignore
    }
    setPendingAdvanceAfterQuiz(advanceOnFinish);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setReviewAnswers(false);
    setQuizSecondsLeft(currentLesson?.quizTimeLimitSec ?? 60);
    setQuizVisible(true);
  };

  const skipQuizAndContinue = () => {
    const shouldAdvance = pendingAdvanceAfterQuiz && canGoNext;
    setQuizVisible(false);
    setPendingAdvanceAfterQuiz(false);
    setReviewAnswers(false);
    if (shouldAdvance) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleSaveNote = () => {
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    if (editingNoteId) {
      updateLessonNote(lessonKey, editingNoteId, trimmed);
      setEditingNoteId(null);
    } else {
      saveLessonNote(lessonKey, {
        id: String(Date.now()),
        seconds: Math.min(Math.floor(positionSec), LESSON_CLIP_DURATION_SEC),
        text: trimmed,
      });
    }
    setNoteInput('');
  };

  const handleDeleteNote = (id: string) => {
    deleteLessonNote(lessonKey, id);
    if (editingNoteId === id) {
      setEditingNoteId(null);
      setNoteInput('');
    }
  };

  const quizScorePercent = useMemo(() => {
    const correct = QUIZ_BANK.filter((q) => selectedAnswers[q.id] === q.answerIndex).length;
    return Math.round((correct / QUIZ_BANK.length) * 100);
  }, [selectedAnswers]);

  const passedQuiz = quizScorePercent >= passingScore;

  const finishQuiz = () => {
    setQuizSubmitted(true);
    setReviewAnswers(false);
    if (currentLesson) {
      enrollCourse(course.id);
      recordQuizScore(currentLesson.id, quizScorePercent, passingScore);
    }
  };

  const advanceAfterPass = () => {
    const shouldAdvance = pendingAdvanceAfterQuiz && canGoNext;
    setQuizVisible(false);
    setPendingAdvanceAfterQuiz(false);
    setReviewAnswers(false);
    if (shouldAdvance) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const goPrev = () => {
    if (canGoPrev) setCurrentIndex((i) => i - 1);
  };

  const goNext = () => {
    openQuiz(canGoNext);
  };

  const topClearance = Math.max(insets.top, 10) + 10;

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={{ flex: 1, backgroundColor: theme.bg }}>
      <View
        style={[
          styles.topBar,
          {
            borderBottomColor: theme.border,
            backgroundColor: theme.surface,
            paddingTop: topClearance,
          },
        ]}
      >
        <Pressable onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={[styles.courseLabel, { color: theme.textMuted }]} numberOfLines={1}>
            {course.title}
          </Text>
          <Text style={[styles.lessonHeaderTitle, { color: theme.text }]} numberOfLines={1}>
            {currentLesson?.title ?? 'Lesson'}
          </Text>
        </View>
        <Pressable
          onPress={() => setSidebarOpen((v) => !v)}
          style={[
            styles.sidebarToggle,
            {
              backgroundColor: sidebarOpen ? theme.pillActive : theme.surfaceAlt,
              borderColor: theme.border,
            },
          ]}
        >
          <Ionicons name="menu" size={18} color={theme.primary} />
          <Text style={[styles.sidebarToggleText, { color: theme.primary }]}>
            {sidebarOpen ? 'Hide' : 'Modules'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.bodyRow}>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.mainScroll}>
          <View style={[styles.playerBox, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}>
            <View style={styles.playerTopMeta}>
              <Text style={[styles.weekPill, { color: theme.badgeText, backgroundColor: theme.badgeBg }]}>
                Week {currentEntry?.week ?? 1} · Local MP4 · {playerStatus}
              </Text>
              <Text style={[styles.timeText, { color: theme.text }]}>
                {formatDuration(positionSec)} / {formatDuration(durationSec)}
              </Text>
            </View>

            {videoError ? (
              <View style={[styles.videoFallback, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <Ionicons name="videocam-off-outline" size={28} color={theme.textMuted} />
                <Text style={[styles.fallbackTitle, { color: theme.text }]}>
                  Local video unavailable
                </Text>
                <Text style={[styles.fallbackSub, { color: theme.textMuted }]}>
                  {lastErrorMessage ?? 'Verify assets/video/video.mp4 exists and retry.'}
                </Text>
                <Pressable
                  onPress={() => void loadStream(SHARED_COURSE_VIDEO, true)}
                  style={[styles.retryBtn, { backgroundColor: theme.primary }]}
                >
                  <Text style={[styles.retryBtnText, { color: primaryTextColor }]}>Retry Video</Text>
                </Pressable>
              </View>
            ) : (
              <VideoView player={player} style={styles.videoPlayer} nativeControls contentFit="contain" />
            )}

            <View style={styles.playerControls}>
              <View style={styles.speedRow}>
                {([0.5, 1, 1.5, 2] as const).map((spd) => (
                  <Pressable
                    key={spd}
                    onPress={() => setPlaybackSpeed(spd)}
                    style={[
                      styles.speedChip,
                      {
                        backgroundColor: playbackSpeed === spd ? theme.pillActive : theme.surface,
                        borderColor: theme.border,
                      },
                    ]}
                  >
                    <Text style={[styles.speedText, { color: theme.text }]}>{spd}x</Text>
                  </Pressable>
                ))}
              </View>

              <Pressable
                onPress={() => {
                  try {
                    if (positionSec >= LESSON_CLIP_DURATION_SEC) {
                      player.currentTime = 0;
                    }
                    player.play();
                  } catch {
                    // ignore
                  }
                }}
                style={[styles.playSmallBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
              >
                <Ionicons name="play" size={15} color={theme.primary} />
                <Text style={[styles.playSmallText, { color: theme.text }]}>Play</Text>
              </Pressable>
            </View>
          </View>

          <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Topic Overview & Summary</Text>
            <Text style={[styles.summaryBody, { color: theme.textMuted }]}>
              {currentEntry?.weekTitle ?? course.subtitle}
            </Text>
            <Text style={[styles.summaryBody, { color: theme.text }]}>{course.subtitle}</Text>
            {(course.outcomes ?? []).slice(0, 3).map((point, idx) => (
              <View key={idx} style={styles.bulletRow}>
                <Ionicons name="checkmark-circle-outline" size={16} color={theme.primary} />
                <Text style={[styles.bulletText, { color: theme.text }]}>{point}</Text>
              </View>
            ))}
          </View>

          <View style={[styles.notesCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Timestamped Notes</Text>
            <View style={styles.noteComposer}>
              <TextInput
                value={noteInput}
                onChangeText={setNoteInput}
                placeholder={`Add note at ${formatDuration(positionSec)}...`}
                placeholderTextColor={theme.textMuted}
                style={[
                  styles.noteInput,
                  { color: theme.text, borderColor: theme.border, backgroundColor: theme.bg },
                ]}
              />
              <Pressable onPress={handleSaveNote} style={[styles.saveNoteBtn, { backgroundColor: theme.primary }]}>
                <Text style={[styles.saveNoteText, { color: primaryTextColor }]}>
                  {editingNoteId ? 'Update' : 'Save'}
                </Text>
              </Pressable>
            </View>

            {notes.map((n) => (
              <View
                key={n.id}
                style={[styles.noteRow, { borderColor: theme.border, backgroundColor: theme.surfaceAlt }]}
              >
                <Pressable
                  onPress={() => {
                    const target = Math.min(n.seconds, LESSON_CLIP_DURATION_SEC);
                    setPositionSec(target);
                    try {
                      player.currentTime = target;
                    } catch {
                      // ignore
                    }
                  }}
                  style={styles.stampBadge}
                >
                  <Text style={[styles.stampText, { color: theme.primary }]}>{formatDuration(n.seconds)}</Text>
                </Pressable>
                <Text style={[styles.noteBody, { color: theme.text }]}>{n.text}</Text>
                <Pressable
                  onPress={() => {
                    setEditingNoteId(n.id);
                    setNoteInput(n.text);
                  }}
                >
                  <Ionicons name="pencil-outline" size={16} color={theme.textMuted} />
                </Pressable>
                <Pressable onPress={() => handleDeleteNote(n.id)}>
                  <Ionicons name="trash-outline" size={16} color={theme.textMuted} />
                </Pressable>
              </View>
            ))}
          </View>

          <View style={styles.navFooter}>
            <Pressable
              disabled={!canGoPrev}
              onPress={goPrev}
              style={[
                styles.navBtn,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  opacity: canGoPrev ? 1 : 0.45,
                },
              ]}
            >
              <Ionicons name="arrow-back" size={17} color={theme.text} />
              <Text style={[styles.navBtnText, { color: theme.text }]}>Previous</Text>
            </Pressable>

            <Pressable
              onPress={goNext}
              style={[styles.navBtn, { backgroundColor: theme.primary, borderColor: theme.primary }]}
            >
              <Text style={[styles.navBtnText, { color: primaryTextColor }]}>
                {canGoNext ? 'Next (Quiz)' : 'Finish Quiz'}
              </Text>
              <Ionicons name="arrow-forward" size={17} color={primaryTextColor} />
            </Pressable>
          </View>
        </ScrollView>

        {sidebarOpen && (
          <View
            style={[
              styles.sidebar,
              {
                backgroundColor: theme.surface,
                borderLeftColor: theme.border,
                paddingTop: topClearance,
              },
            ]}
          >
            <Text style={[styles.sidebarTitle, { color: theme.text }]}>Course Progress</Text>
            <View style={[styles.statBox, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}>
              <Text style={[styles.statLine, { color: theme.text }]}>Modules: {moduleStats.totalModules}</Text>
              <Text style={[styles.statLine, { color: theme.primary }]}>
                Learning / Done: {moduleStats.completedCount}
              </Text>
              <Text style={[styles.statLine, { color: theme.textMuted }]}>
                Remaining: {moduleStats.remainingCount}
              </Text>
              <Text style={[styles.statLine, { color: theme.text }]}>
                Total Time: {formatDuration(moduleStats.totalTimeSec)}
              </Text>
              <Text style={[styles.statLine, { color: theme.textMuted }]}>
                Time Left: {formatDuration(moduleStats.remainingTimeSec)}
              </Text>
            </View>

            <ScrollView contentContainerStyle={{ gap: 6, paddingBottom: 24 }}>
              {flatLessons.map((entry, idx) => {
                const active = idx === currentIndex;
                const done = Boolean(completedLessonIds[entry.lesson.id]);
                return (
                  <Pressable
                    key={entry.lesson.id}
                    onPress={() => {
                      setCurrentIndex(idx);
                      setSidebarOpen(false);
                    }}
                    style={[
                      styles.moduleItem,
                      {
                        backgroundColor: active ? theme.pillActive : theme.bg,
                        borderColor: active ? theme.primary : theme.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name={done ? 'checkmark-circle' : 'play-circle-outline'}
                      size={16}
                      color={done ? theme.primary : theme.textMuted}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.moduleItemTitle, { color: theme.text }]} numberOfLines={2}>
                        {entry.lesson.title}
                      </Text>
                      <Text style={[styles.moduleItemMeta, { color: theme.textMuted }]}>
                        W{entry.week} · {formatDuration(LESSON_CLIP_DURATION_SEC)}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        )}
      </View>

      <Modal visible={quizVisible} animationType="slide" onRequestClose={skipQuizAndContinue}>
        <SafeAreaView edges={['left', 'right', 'bottom']} style={{ flex: 1, backgroundColor: theme.bg }}>
          <View
            style={[
              styles.quizHeader,
              { borderBottomColor: theme.border, paddingTop: topClearance },
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.quizTitle, { color: theme.text }]}>
                Lesson Quiz ({passingScore}% to pass)
              </Text>
              <Text style={[styles.quizSub, { color: theme.textMuted }]}>
                Time left: {quizSecondsLeft}s · Tap ✕ to skip
              </Text>
            </View>
            <Pressable
              accessibilityLabel="Skip quiz"
              onPress={skipQuizAndContinue}
              style={[styles.closeQuizBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
            >
              <Ionicons name="close" size={20} color={theme.text} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.quizBody}>
            {QUIZ_BANK.map((q, qIdx) => (
              <View
                key={q.id}
                style={[styles.qCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
              >
                <Text style={[styles.qPrompt, { color: theme.text }]}>
                  {qIdx + 1}. {q.prompt}
                </Text>
                {q.options.map((opt, oIdx) => {
                  const chosen = selectedAnswers[q.id] === oIdx;
                  const isCorrect = quizSubmitted && q.answerIndex === oIdx;
                  return (
                    <Pressable
                      key={opt}
                      onPress={() => {
                        if (quizSubmitted) return;
                        setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                      }}
                      style={[
                        styles.optRow,
                        {
                          borderColor: isCorrect || chosen ? theme.primary : theme.border,
                          backgroundColor: isCorrect || chosen ? theme.pillActive : theme.bg,
                        },
                      ]}
                    >
                      <Text style={[styles.optText, { color: theme.text }]}>{opt}</Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}

            {quizSubmitted && (
              <View
                style={[
                  styles.resultBox,
                  {
                    backgroundColor: passedQuiz ? theme.pillActive : theme.surfaceAlt,
                    borderColor: passedQuiz ? theme.primary : theme.border,
                  },
                ]}
              >
                <Text style={[styles.resultTitle, { color: theme.text }]}>
                  {passedQuiz
                    ? `Score: ${quizScorePercent}% — Passed! Ready for the next lesson.`
                    : `Score: ${quizScorePercent}% — Retake Quiz (need ${passingScore}% to unlock next lesson)`}
                </Text>

                <Pressable
                  onPress={() => setReviewAnswers((prev) => !prev)}
                  style={[
                    styles.reviewToggleBtn,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                >
                  <Ionicons
                    name={reviewAnswers ? 'eye-off-outline' : 'eye-outline'}
                    size={16}
                    color={theme.primary}
                  />
                  <Text style={[styles.reviewToggleText, { color: theme.primary }]}>
                    {reviewAnswers ? 'Hide Answer Review' : 'Review Answers'}
                  </Text>
                </Pressable>
              </View>
            )}

            {quizSubmitted && reviewAnswers && (
              <View style={{ gap: 10 }}>
                {QUIZ_BANK.map((q, idx) => {
                  const chosenIdx = selectedAnswers[q.id];
                  const isRight = chosenIdx === q.answerIndex;
                  return (
                    <View
                      key={`review-${q.id}`}
                      style={[
                        styles.reviewCard,
                        {
                          backgroundColor: theme.surface,
                          borderColor: isRight ? theme.primary : theme.border,
                        },
                      ]}
                    >
                      <Text style={[styles.qPrompt, { color: theme.text }]}>
                        {idx + 1}. {q.prompt}
                      </Text>
                      <Text style={[styles.reviewLine, { color: isRight ? theme.primary : theme.textMuted }]}>
                        Your answer: {chosenIdx !== undefined ? q.options[chosenIdx] : 'No answer selected'}
                      </Text>
                      <Text style={[styles.reviewLine, { color: theme.primary }]}>
                        Correct answer: {q.options[q.answerIndex]}
                      </Text>
                    </View>
                  );
                })}
              </View>
            )}

            <View style={styles.quizActions}>
              <Pressable
                onPress={skipQuizAndContinue}
                style={[styles.secondaryQuizBtn, { borderColor: theme.border, backgroundColor: theme.surface }]}
              >
                <Text style={[styles.optText, { color: theme.text }]}>Skip</Text>
              </Pressable>

              {!quizSubmitted ? (
                <Pressable onPress={finishQuiz} style={[styles.submitQuizBtn, { backgroundColor: theme.primary }]}>
                  <Text style={[styles.submitQuizText, { color: primaryTextColor }]}>Submit Quiz</Text>
                </Pressable>
              ) : passedQuiz ? (
                <Pressable
                  onPress={advanceAfterPass}
                  style={[styles.submitQuizBtn, { backgroundColor: theme.primary }]}
                >
                  <Text style={[styles.submitQuizText, { color: primaryTextColor }]}>
                    {pendingAdvanceAfterQuiz && canGoNext ? 'Next Lesson' : 'Done'}
                  </Text>
                </Pressable>
              ) : (
                <Pressable
                  onPress={() => openQuiz(pendingAdvanceAfterQuiz)}
                  style={[styles.submitQuizBtn, { backgroundColor: theme.primary }]}
                >
                  <Text style={[styles.submitQuizText, { color: primaryTextColor }]}>Retake Quiz</Text>
                </Pressable>
              )}
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  iconBtn: { padding: 4 },
  courseLabel: { fontSize: 11, fontWeight: '600' },
  lessonHeaderTitle: { fontSize: 15, fontWeight: '800' },
  sidebarToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
  },
  sidebarToggleText: { fontSize: 13, fontWeight: '700' },
  bodyRow: { flex: 1, flexDirection: 'row' },
  mainScroll: { padding: 14, gap: 14, paddingBottom: 32 },
  playerBox: { borderWidth: 1, borderRadius: 14, padding: 12, gap: 12 },
  playerTopMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  weekPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, fontSize: 12, fontWeight: '700' },
  timeText: { fontSize: 13, fontWeight: '700' },
  videoPlayer: { width: '100%', height: 215, borderRadius: 12, backgroundColor: '#000' },
  videoFallback: {
    width: '100%',
    height: 215,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 6,
  },
  fallbackTitle: { fontSize: 14, fontWeight: '700' },
  fallbackSub: { fontSize: 12, textAlign: 'center' },
  retryBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, marginTop: 4 },
  retryBtnText: { fontSize: 12, fontWeight: '800' },
  playerControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  speedRow: { flexDirection: 'row', gap: 6 },
  speedChip: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 9, paddingVertical: 5 },
  speedText: { fontSize: 12, fontWeight: '700' },
  playSmallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  playSmallText: { fontSize: 12, fontWeight: '700' },
  summaryCard: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 8 },
  summaryBody: { fontSize: 14, lineHeight: 20 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  bulletText: { flex: 1, fontSize: 13, lineHeight: 19 },
  notesCard: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 10 },
  sectionTitle: { fontSize: 17, fontWeight: '800' },
  noteComposer: { flexDirection: 'row', gap: 8 },
  noteInput: { flex: 1, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, height: 42, fontSize: 14 },
  saveNoteBtn: { borderRadius: 10, paddingHorizontal: 14, justifyContent: 'center' },
  saveNoteText: { fontWeight: '800', fontSize: 13 },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderRadius: 10, padding: 10 },
  stampBadge: { paddingHorizontal: 6, paddingVertical: 3 },
  stampText: { fontSize: 12, fontWeight: '800' },
  noteBody: { flex: 1, fontSize: 13 },
  navFooter: { flexDirection: 'row', gap: 10, marginTop: 4 },
  navBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
  },
  navBtnText: { fontSize: 14, fontWeight: '800' },
  sidebar: {
    width: 230,
    borderLeftWidth: 1,
    paddingHorizontal: 10,
    paddingBottom: 14,
    gap: 10,
  },
  sidebarTitle: { fontSize: 15, fontWeight: '800' },
  statBox: { borderWidth: 1, borderRadius: 10, padding: 10, gap: 3 },
  statLine: { fontSize: 12, fontWeight: '700' },
  moduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
  },
  moduleItemTitle: { fontSize: 12, fontWeight: '700' },
  moduleItemMeta: { fontSize: 11, fontWeight: '600', marginTop: 2 },
  quizHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  quizTitle: { fontSize: 18, fontWeight: '800' },
  quizSub: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  closeQuizBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizBody: { padding: 16, gap: 12, paddingBottom: 36 },
  qCard: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 },
  qPrompt: { fontSize: 14, fontWeight: '700', lineHeight: 20 },
  optRow: { borderWidth: 1, borderRadius: 10, padding: 11 },
  optText: { fontSize: 13, fontWeight: '600' },
  resultBox: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 10 },
  resultTitle: { fontSize: 14, fontWeight: '800' },
  reviewToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 9,
  },
  reviewToggleText: { fontSize: 13, fontWeight: '800' },
  reviewCard: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 5 },
  reviewLine: { fontSize: 12, fontWeight: '700' },
  quizActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  secondaryQuizBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
  },
  submitQuizBtn: {
    flex: 2,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
  },
  submitQuizText: { fontSize: 14, fontWeight: '800' },
});