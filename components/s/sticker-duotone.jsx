import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mwtsxwu5q.css';
import '../../css/p/p0vj2u-ky.css';
import '../../css/b/b_y2rbbtm.css';
import '../../css/a/aaqctlb6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mwtsxwu5q"/><path class="p0vj2u-ky"/></g><path class="b_y2rbbtm"/><path class="aaqctlb6t"/></g>`,
		"fallback": "fmicon:sticker-duotone",
	});
}

export default Component;
