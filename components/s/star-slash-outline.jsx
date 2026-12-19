import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rt9p640vp.css';
import '../../css/h/hzayoqs7g.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rt9p640vp"/><path class="hzayoqs7g"/><path class="cir84wb_f"/></g>`,
		"fallback": "fmicon:star-slash-outline",
	});
}

export default Component;
