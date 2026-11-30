import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qgd07mb3h.css';
import '../../css/z/zngjyebrl.css';
import '../../css/p/pfz-xqvfg.css';
import '../../css/q/qvrd6z4vd.css';
import '../../css/a/aa4nuq7fl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGEECuPdfF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qgd07mb3h"/><path class="zngjyebrl"/><path class="pfz-xqvfg"/></mask><g mask="url(#SVGEECuPdfF)"><path class="qvrd6z4vd"/><path class="aa4nuq7fl"/></g></g>`,
		"fallback": "kineticons:road-filled",
	});
}

export default Component;
