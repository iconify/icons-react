import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y0ohn2nme.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ln3uxrb9h.css';
import '../../css/c/cpelftd5q.css';
import '../../css/q/q71selbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary y0ohn2nme"/><g class="dt0cm9dhy primary"><path class="ln3uxrb9h"/><path class="cpelftd5q"/><path class="q71selbya"/></g>`,
		"fallback": "iconaut:vector-line-duo",
	});
}

export default Component;
