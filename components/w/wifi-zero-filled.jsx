import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/y8m2fyrdd.css';
import '../../css/l/lgkgkgt3w.css';
import '../../css/c/cbgvxvexr.css';
import '../../css/d/djan6pbam.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG3wudJdlv" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y8m2fyrdd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lgkgkgt3w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cbgvxvexr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="djan6pbam"/></g></mask><rect mask="url(#SVG3wudJdlv)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:wifi-zero-filled",
	});
}

export default Component;
