import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y8m2fyrdd.css';
import '../../css/l/lgkgkgt3w.css';
import '../../css/c/cbgvxvexr.css';
import '../../css/d/djan6pbam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y8m2fyrdd"/><path class="lgkgkgt3w"/><path class="cbgvxvexr"/><path class="djan6pbam"/></g>`,
		"fallback": "kineticons:wifi-zero",
	});
}

export default Component;
