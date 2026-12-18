import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/abbh4rbnw.css';
import '../../css/f/f8-_jtb7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="abbh4rbnw"/><line x1="2.5" x2="21.5" y1="6.5" y2="6.5"/><line x1="4.5" x2="19.25" y1="19.25" y2="19.25"/><path class="f8-_jtb7t"/></g>`,
		"fallback": "nodo:card-swipe",
	});
}

export default Component;
