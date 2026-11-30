import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/b/bewc4obpi.css';
import '../../css/p/pe_oa_bbr.css';
import '../../css/v/vpzi2_bkn.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGVi75fcuL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yw227t0mb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wd-bv-4yv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bewc4obpi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pe_oa_bbr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vpzi2_bkn"/></g></mask><rect mask="url(#SVGVi75fcuL)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-up-0-1-filled",
	});
}

export default Component;
