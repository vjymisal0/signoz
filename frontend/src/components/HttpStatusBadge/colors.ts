import type { BadgeColorType } from '@signozhq/ui/badge';

export function getStatusCodeColor(statusCode: number): BadgeColorType {
	if (statusCode >= 200 && statusCode < 300) {
		return 'success';
	}
	if (statusCode >= 300 && statusCode < 400) {
		return 'primary';
	}
	if (statusCode >= 400 && statusCode < 500) {
		return 'warning';
	}
	if (statusCode >= 500) {
		return 'danger';
	}
	if (statusCode >= 100 && statusCode < 200) {
		return 'secondary';
	}
	return 'primary';
}

const statusCodeFields = new Set([
	'responseStatusCode',
	'response_status_code',
	'http.status_code',
	'http.response.status_code',
]);

export function getHttpFieldBadgeColor(
	name: string,
	value: string,
): BadgeColorType {
	if (!statusCodeFields.has(name) || !/^[1-5]\d{2}$/.test(value)) {
		return 'secondary';
	}
	return getStatusCodeColor(Number(value));
}
