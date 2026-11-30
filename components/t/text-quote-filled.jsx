import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/tifs31qnz.css';
import '../../css/u/u5c5o9bhk.css';
import '../../css/e/e20973bpd.css';
import '../../css/o/oqllb_brw.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGJ57IAbLO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tifs31qnz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u5c5o9bhk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e20973bpd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oqllb_brw"/></g></mask><rect mask="url(#SVGJ57IAbLO)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:text-quote-filled",
	});
}

export default Component;
