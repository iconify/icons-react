import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bkri1_vyi.css';
import '../../css/a/ac55n_b2h.css';
import '../../css/m/m46wrihom.css';
import '../../css/c/cwoc7tb0i.css';
import '../../css/w/w812v2s-h.css';
import '../../css/a/a4mvd_x-x.css';
import '../../css/o/o9o482bgl.css';
import '../../css/c/cfd43lbgp.css';
import '../../css/r/r182r524c.css';
import '../../css/y/ydrs0ob2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bkri1_vyi"/><path class="ac55n_b2h"/><path class="m46wrihom"/><path class="cwoc7tb0i"/><path class="w812v2s-h"/><path class="a4mvd_x-x"/><path class="o9o482bgl"/><path class="cfd43lbgp"/><path class="r182r524c"/><path class="ydrs0ob2l"/></g>`,
		"fallback": "kineticons:waves-ladder-duotone",
	});
}

export default Component;
