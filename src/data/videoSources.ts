import type { VideoSource } from 'expo-video';
import type { Course, Lesson } from '../types';

export const SHARED_COURSE_VIDEO = require('../../assets/video/video.mp4') as VideoSource;

export const LESSON_CLIP_DURATION_SEC = 120; // 2 minutes

export function resolveCourseVideoSource(_course?: Course, _lesson?: Lesson): VideoSource {
  return SHARED_COURSE_VIDEO;
}