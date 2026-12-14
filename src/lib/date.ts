import dayjs from 'dayjs';
import 'dayjs/locale/ja';
import relativeTime from 'dayjs/plugin/relativeTime';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

dayjs.extend(relativeTime);
dayjs.extend(utc);
dayjs.extend(timezone);

// ビルド環境（Vercel は UTC）に左右されず、読者と同じ日本時間の日付で表示する
const DISPLAY_TIMEZONE = 'Asia/Tokyo';

export function formatDate(iso: string): string {
	return dayjs(iso).tz(DISPLAY_TIMEZONE).format('YYYY/MM/DD');
}

export function formatRelative(iso: string): string {
	return dayjs(iso).locale('ja').fromNow();
}
