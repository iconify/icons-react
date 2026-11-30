import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/k/kxkgmubub.css';
import '../../css/r/rqsil4hov.css';
import '../../css/r/rzb8izb8n.css';
import '../../css/a/ah1iiubfc.css';
import '../../css/m/m2asvlk0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="kxkgmubub"/><path class="rqsil4hov"/><path class="rzb8izb8n"/></g><path class="ah1iiubfc"/><path class="m2asvlk0h"/></g>`,
		"fallback": "kineticons:file-chart-pie-filled",
	});
}

export default Component;
