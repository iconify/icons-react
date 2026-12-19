import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/th_aanb8a.css';
import '../../css/j/jvf-m2_qj.css';
import '../../css/x/xde5jqb1n.css';
import '../../css/r/rfez_ibms.css';
import '../../css/n/nc4wvtbkg.css';
import '../../css/u/uy__by3wb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="th_aanb8a"/><path class="jvf-m2_qj"/><path class="xde5jqb1n"/><path class="rfez_ibms"/><path class="nc4wvtbkg"/><path class="uy__by3wb"/></g>`,
		"fallback": "fmicon:music-circle-bold",
	});
}

export default Component;
