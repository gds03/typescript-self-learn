import { CronExpressionParser } from 'cron-parser';

const supabaseTs = '2025-07-02 23:06:06.588';
const lastRun = supabaseTs != null ? new Date(supabaseTs) : new Date(0);
const now = new Date();

try {
  const interval = CronExpressionParser.parse('0 18 cc * 1,3,5');
  const next = interval.next().getTime();
  const afterNext = interval.next().getTime();

  // Difference in milliseconds
  const diffMs = afterNext - next;
  const diffMinutes = diffMs / (1000 * 60);
  console.log(`Runs every ${diffMinutes} minutes`);

  const diffExecutions = (now.getTime() - lastRun.getTime()) / (1000 * 60);

  const needSchedule = diffExecutions >= diffMinutes;
  console.log(`Should go for schedule: ${needSchedule}`);


  
} catch (err) {
  console.log('Error:' + err);
}