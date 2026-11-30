import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/j/jp96ho7iw.css';
import '../../css/m/m4fgmvbpn.css';
import '../../css/r/rwmabpb2v.css';
import '../../css/m/milvkg3cv.css';
import '../../css/k/k1oyc_1rf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="jp96ho7iw"/><path class="m4fgmvbpn"/><path class="rwmabpb2v"/></g><path class="milvkg3cv"/><path class="k1oyc_1rf"/></g>`,
		"fallback": "kineticons:file-volume-filled",
	});
}

export default Component;
