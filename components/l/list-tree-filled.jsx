import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jjmdwv_7w.css';
import '../../css/f/f2m4wubik.css';
import '../../css/o/ojbs-udmz.css';
import '../../css/c/ceymn1b2c.css';
import '../../css/h/h11wgbexv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGlu7qybkH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jjmdwv_7w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f2m4wubik"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ojbs-udmz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ceymn1b2c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h11wgbexv"/></g></mask><rect mask="url(#SVGlu7qybkH)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-tree-filled",
	});
}

export default Component;
