import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/i/iei5q59ur.css';
import '../../css/v/v-rveib6w.css';
import '../../css/c/cln7ngfmh.css';
import '../../css/j/jfc_kxbox.css';
import '../../css/k/kjf8k2wvi.css';
import '../../css/z/zypd6obgf.css';
import '../../css/c/cl4g72wih.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGRFr2Tcvr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="iei5q59ur"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v-rveib6w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cln7ngfmh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jfc_kxbox"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kjf8k2wvi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zypd6obgf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cl4g72wih"/></g></mask><rect mask="url(#SVGRFr2Tcvr)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:cut-here-filled",
	});
}

export default Component;
