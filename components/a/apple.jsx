import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hw3np4btt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hw3np4btt"/>`,
		"fallback": "fmicon:apple",
	});
}

export default Component;
