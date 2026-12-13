import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mn71r0jcc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/ma5v54b6u.css';
import '../../css/t/tj34gabzo.css';
import '../../css/p/pgq1odbko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mn71r0jcc secondary"/><g class="dt0cm9dhy primary"><path class="ma5v54b6u"/><path class="tj34gabzo"/><path class="pgq1odbko"/></g>`,
		"fallback": "iconaut:cohere-duo",
	});
}

export default Component;
