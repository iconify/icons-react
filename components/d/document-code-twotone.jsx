import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu17dac9b.css';
import '../../css/d/dsp5x4bdt.css';
import '../../css/l/liy4d-blv.css';
import '../../css/q/q6_9565ej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uu17dac9b"/><path class="dsp5x4bdt"/><path class="liy4d-blv"/><path class="q6_9565ej"/></g>`,
		"fallback": "fmicon:document-code-twotone",
	});
}

export default Component;
