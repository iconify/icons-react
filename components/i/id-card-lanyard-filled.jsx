import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/knbf89bex.css';
import '../../css/c/ck_pxomsp.css';
import '../../css/o/oer5h_b6t.css';
import '../../css/h/h_yaczbmm.css';
import '../../css/b/bz3g51_fv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGpbJZaeub" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="knbf89bex"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ck_pxomsp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oer5h_b6t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h_yaczbmm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bz3g51_fv"/></g></mask><rect mask="url(#SVGpbJZaeub)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:id-card-lanyard-filled",
	});
}

export default Component;
