import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/nts4s5l5t.css';
import '../../css/k/klwgbhd9b.css';
import '../../css/z/zryiiz-7b.css';
import '../../css/l/lyta_w31h.css';
import '../../css/m/m9o-uac_o.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCPBDmcpm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nts4s5l5t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="klwgbhd9b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zryiiz-7b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lyta_w31h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m9o-uac_o"/></g></mask><rect mask="url(#SVGCPBDmcpm)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:eye-closed-filled",
	});
}

export default Component;
