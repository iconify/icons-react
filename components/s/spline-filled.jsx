import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/le55sybqk.css';
import '../../css/o/odu51tbkx.css';
import '../../css/n/nrw1tbcax.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGYufcd3xj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="le55sybqk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="odu51tbkx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nrw1tbcax"/></g></mask><rect mask="url(#SVGYufcd3xj)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:spline-filled",
	});
}

export default Component;
