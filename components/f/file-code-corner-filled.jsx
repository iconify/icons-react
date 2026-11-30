import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/f/fdwwpsbvy.css';
import '../../css/z/zje_pcbst.css';
import '../../css/t/tp3ptcb1k.css';
import '../../css/q/qj1cszbri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="fdwwpsbvy"/></g><path class="zje_pcbst"/><path class="tp3ptcb1k"/><path class="qj1cszbri"/></g>`,
		"fallback": "kineticons:file-code-corner-filled",
	});
}

export default Component;
