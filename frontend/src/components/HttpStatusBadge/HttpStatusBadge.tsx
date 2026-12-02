import { Badge } from '@signozhq/ui/badge';

import { getStatusCodeColor } from './colors';

interface HttpStatusBadgeProps {
	statusCode: string | number;
	testId?: string;
}

function HttpStatusBadge({
	statusCode,
	testId,
}: HttpStatusBadgeProps): JSX.Element | null {
	const numericStatusCode = Number(statusCode);

	if (!numericStatusCode || numericStatusCode <= 0) {
		return null;
	}

	const color = getStatusCodeColor(numericStatusCode);

	return (
		<Badge color={color} variant="outlined" testId={testId}>
			{statusCode}
		</Badge>
	);
}

export default HttpStatusBadge;
