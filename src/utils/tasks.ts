import { Subject, StudyTask } from '@/types';

export function getSubjectName(task: StudyTask, subjects: Subject[]): string {
  return subjects.find(subject => subject.id === task.subjectId)?.name ?? task.subjectName;
}
