import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgc2ttbtk.css';
import '../../css/t/twdov45uv.css';
import '../../css/m/mjv52wb_w.css';
import '../../css/b/bf_d2nbda.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xgc2ttbtk"/><path class="twdov45uv"/><path class="mjv52wb_w"/><path class="bf_d2nbda"/></g>`,
		"fallback": "fmicon:ticket-star",
	});
}

export default Component;
