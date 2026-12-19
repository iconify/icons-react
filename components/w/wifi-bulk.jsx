import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ln66m5bjl.css';
import '../../css/m/mxryyw84o.css';
import '../../css/v/v6hw0_bwb.css';
import '../../css/m/mhzhbrbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ln66m5bjl"/><path class="mxryyw84o"/><path class="v6hw0_bwb"/><path class="mhzhbrbjx"/></g>`,
		"fallback": "fmicon:wifi-bulk",
	});
}

export default Component;
