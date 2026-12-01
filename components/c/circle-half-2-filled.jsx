import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/knvrk6b7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="knvrk6b7z"/>`,
		"fallback": "tabler:circle-half-2-filled",
	});
}

export default Component;
