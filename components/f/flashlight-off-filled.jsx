import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/tpcq6-b2m.css';
import '../../css/i/ipruotblm.css';
import '../../css/p/p6355bjnr.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/a/a-mm_w60t.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG0libzcGl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tpcq6-b2m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ipruotblm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p6355bjnr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a-mm_w60t"/></g></mask><rect mask="url(#SVG0libzcGl)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:flashlight-off-filled",
	});
}

export default Component;
