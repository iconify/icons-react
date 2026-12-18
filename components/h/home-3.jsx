import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/culctebmr.css';
import '../../css/g/gs6dmkb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="culctebmr"/><path class="gs6dmkb5q"/></g>`,
		"fallback": "biskit:home-3",
	});
}

export default Component;
