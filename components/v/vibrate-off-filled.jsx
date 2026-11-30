import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/uutsf0bqv.css';
import '../../css/l/l06pu2pxr.css';
import '../../css/r/rawpi4e_e.css';
import '../../css/p/pgedf-b3b.css';
import '../../css/h/h5aasnoaq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGYiasadjA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uutsf0bqv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l06pu2pxr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rawpi4e_e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pgedf-b3b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h5aasnoaq"/></g></mask><rect mask="url(#SVGYiasadjA)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:vibrate-off-filled",
	});
}

export default Component;
