import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/wa6p_8x9b.css';
import '../../css/h/hb9r43t-n.css';
import '../../css/e/eyqc7edla.css';
import '../../css/d/d9c87xb3w.css';
import '../../css/n/n4jvdkgos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGRxSSIdXD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wa6p_8x9b"/></mask><mask id="SVGMqc7lboV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hb9r43t-n"/></mask><g mask="url(#SVGRxSSIdXD)"><path class="eyqc7edla"/><path class="d9c87xb3w"/></g><g mask="url(#SVGMqc7lboV)"><path class="n4jvdkgos"/></g></g>`,
		"fallback": "kineticons:banana-filled",
	});
}

export default Component;
