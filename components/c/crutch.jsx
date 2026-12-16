import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/lmsx43b_f.css';
import '../../css/r/rb17ccujj.css';
import '../../css/p/pa6ys7b2j.css';
import '../../css/o/o2iy_kq4q.css';
import '../../css/g/gx-m2dw3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="lmsx43b_f wm-shadow"/><path class="rb17ccujj"/><path class="pa6ys7b2j"/><path class="o2iy_kq4q"/><path class="gx-m2dw3k"/></g>`,
		"fallback": "withicons-retro:crutch",
	});
}

export default Component;
