import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu17dac9b.css';
import '../../css/m/mip00bb_b.css';
import '../../css/u/udo30wbyd.css';
import '../../css/r/rtka_vbco.css';
import '../../css/b/b6ov4ybkr.css';
import '../../css/q/q89w95j5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uu17dac9b"/><path class="mip00bb_b"/><path class="udo30wbyd"/><path class="rtka_vbco"/><path class="b6ov4ybkr"/><path class="q89w95j5q"/></g>`,
		"fallback": "fmicon:gameboy-twotone",
	});
}

export default Component;
