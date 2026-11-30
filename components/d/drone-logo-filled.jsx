import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mt_yt1b1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mt_yt1b1q"/>`,
		"fallback": "kineticons:drone-logo-filled",
	});
}

export default Component;
