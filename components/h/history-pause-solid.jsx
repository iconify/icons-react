import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iiiq1-4zb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iiiq1-4zb"/>`,
		"fallback": "iconaut:history-pause-solid",
	});
}

export default Component;
