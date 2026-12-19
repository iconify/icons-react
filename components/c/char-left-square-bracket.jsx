import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xkdyhwbur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xkdyhwbur"/>`,
		"fallback": "qingicon:char-left-square-bracket",
	});
}

export default Component;
