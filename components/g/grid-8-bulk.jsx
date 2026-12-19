import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dsb4yy4ej.css';
import '../../css/u/uww56g_oy.css';
import '../../css/r/rfzti_gtb.css';
import '../../css/s/s2ejvoypt.css';
import '../../css/t/tqiykzv_s.css';
import '../../css/g/gr7fyzbwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dsb4yy4ej"/><path class="uww56g_oy"/><path class="rfzti_gtb"/><path class="s2ejvoypt"/><path class="tqiykzv_s"/><path class="gr7fyzbwm"/></g>`,
		"fallback": "fmicon:grid-8-bulk",
	});
}

export default Component;
