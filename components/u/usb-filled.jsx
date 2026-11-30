import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/pk_defboq.css';
import '../../css/d/dx_0_5bgb.css';
import '../../css/d/d7bbvqj3f.css';
import '../../css/x/xfr42pfda.css';
import '../../css/q/qg2mbsk3f.css';
import '../../css/w/wrdwhbk_e.css';
import '../../css/h/hiqvvfbef.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGxuGIObjf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pk_defboq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dx_0_5bgb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d7bbvqj3f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xfr42pfda"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qg2mbsk3f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wrdwhbk_e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hiqvvfbef"/></g></mask><rect mask="url(#SVGxuGIObjf)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:usb-filled",
	});
}

export default Component;
