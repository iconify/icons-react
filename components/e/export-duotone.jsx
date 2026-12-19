import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tilrzdtxv.css';
import '../../css/q/q2lqjopyo.css';
import '../../css/f/f_0_181mk.css';
import '../../css/c/ckqly8b7v.css';
import '../../css/p/padj-2yxl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tilrzdtxv"/><path class="q2lqjopyo"/></g><path class="f_0_181mk"/><path class="ckqly8b7v"/><path class="padj-2yxl"/></g>`,
		"fallback": "fmicon:export-duotone",
	});
}

export default Component;
