import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/a4mvd_x-x.css';
import '../../css/o/o9o482bgl.css';
import '../../css/c/cfd43lbgp.css';
import '../../css/r/r182r524c.css';
import '../../css/y/ydrs0ob2l.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGgvetHcAe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a4mvd_x-x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="o9o482bgl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cfd43lbgp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r182r524c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ydrs0ob2l"/></g></mask><rect mask="url(#SVGgvetHcAe)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:waves-ladder-filled",
	});
}

export default Component;
