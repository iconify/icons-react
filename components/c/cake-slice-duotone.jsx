import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bvzzgw_0i.css';
import '../../css/q/qmcau5bza.css';
import '../../css/j/j1e1y6a6j.css';
import '../../css/p/pittg2fhd.css';
import '../../css/h/hnzy6qbxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bvzzgw_0i"/><path class="qmcau5bza"/><path class="j1e1y6a6j"/><path class="pittg2fhd"/><path class="hnzy6qbxf"/><path class="qmcau5bza"/></g>`,
		"fallback": "kineticons:cake-slice-duotone",
	});
}

export default Component;
