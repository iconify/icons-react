import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/we4uoibot.css';
import '../../css/u/uad3v2b7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="we4uoibot"/><path class="uad3v2b7r"/>`,
		"fallback": "pikaicons:thumb-reaction-like-duo-solid",
	});
}

export default Component;
