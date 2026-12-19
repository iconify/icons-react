import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/uvuh8_bcd.css';
import '../../css/k/kdabtjb8i.css';
import '../../css/j/j9-5r49ej.css';
import '../../css/o/oio9m5bhi.css';
import '../../css/j/jlhx00bco.css';
import '../../css/j/jkbt9btcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="uvuh8_bcd"/><path class="kdabtjb8i"/><path class="j9-5r49ej"/></g><path class="oio9m5bhi"/><path class="jlhx00bco"/><path class="jkbt9btcv"/></g>`,
		"fallback": "fmicon:slider-horizontal-duotone",
	});
}

export default Component;
