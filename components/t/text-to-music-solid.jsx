import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uhmj983qh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uhmj983qh"/>`,
		"fallback": "iconaut:text-to-music-solid",
	});
}

export default Component;
