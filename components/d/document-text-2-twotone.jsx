import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu17dac9b.css';
import '../../css/d/dsp5x4bdt.css';
import '../../css/k/k_0ky-x3h.css';
import '../../css/p/pmt5232hc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uu17dac9b"/><path class="dsp5x4bdt"/><path class="k_0ky-x3h"/><path class="pmt5232hc"/></g>`,
		"fallback": "fmicon:document-text-2-twotone",
	});
}

export default Component;
