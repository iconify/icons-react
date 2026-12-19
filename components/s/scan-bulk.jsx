import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zod19xs0s.css';
import '../../css/w/wgoeyub8i.css';
import '../../css/q/qf0lvyb4b.css';
import '../../css/y/yib7i5bzs.css';
import '../../css/o/ozgfjj1tb.css';
import '../../css/o/or00_tbhx.css';
import '../../css/k/kf-p3zntx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zod19xs0s"/><path class="wgoeyub8i"/><path class="qf0lvyb4b"/><path class="yib7i5bzs"/><path class="ozgfjj1tb"/><path class="or00_tbhx"/><path class="kf-p3zntx"/></g>`,
		"fallback": "fmicon:scan-bulk",
	});
}

export default Component;
