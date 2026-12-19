import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgc2ttbtk.css';
import '../../css/t/tl0cws_xh.css';
import '../../css/d/dfwvd002i.css';
import '../../css/z/zx_e8abjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xgc2ttbtk"/><path class="tl0cws_xh"/><path class="dfwvd002i"/><path class="zx_e8abjn"/></g>`,
		"fallback": "fmicon:ticket-star-twotone",
	});
}

export default Component;
