import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/l_v3mer7v.css';
import '../../css/z/zn_euluvf.css';
import '../../css/m/mg149ac8a.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/y/yvwbi-etd.css';
import '../../css/m/m8n_3d3oq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGEBzK4bzd" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="l_v3mer7v"/><path class="zn_euluvf"/></mask><g mask="url(#SVGEBzK4bzd)"><path class="mg149ac8a"/><path class="asi6h5wiw"/></g><path class="yvwbi-etd"/><path class="m8n_3d3oq"/></g>`,
		"fallback": "kineticons:drive-download-filled",
	});
}

export default Component;
