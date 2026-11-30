import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/idiq95btl.css';
import '../../css/z/zi4ece7jh.css';
import '../../css/k/kuis1lbzv.css';
import '../../css/h/h46ohboxn.css';
import '../../css/f/f-j0z4bqr.css';
import '../../css/l/l8sdc_guz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGweBEgebm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="idiq95btl"/><path class="zi4ece7jh"/><path class="kuis1lbzv"/><path class="h46ohboxn"/></mask><g mask="url(#SVGweBEgebm)"><path class="f-j0z4bqr"/><path class="l8sdc_guz"/></g></g>`,
		"fallback": "kineticons:ethernet-filled",
	});
}

export default Component;
