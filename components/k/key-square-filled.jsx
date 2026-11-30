import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gpfi7vw0u.css';
import '../../css/m/macu8kdsf.css';
import '../../css/r/r8-8iwbpb.css';
import '../../css/q/q-6axibvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGIAzVxeyL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gpfi7vw0u"/></mask><g mask="url(#SVGIAzVxeyL)"><path class="macu8kdsf"/><path class="r8-8iwbpb"/></g><path class="q-6axibvk"/></g>`,
		"fallback": "kineticons:key-square-filled",
	});
}

export default Component;
