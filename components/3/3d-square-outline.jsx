import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/k/ki55a_g3g.css';
import '../../css/c/csfi96wof.css';
import '../../css/h/hqi5tsk0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="ki55a_g3g"/><path class="csfi96wof"/><path class="hqi5tsk0q"/></g>`,
		"fallback": "fmicon:3d-square-outline",
	});
}

export default Component;
