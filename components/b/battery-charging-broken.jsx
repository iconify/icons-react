import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/q/q6bm7pbvd.css';
import '../../css/o/ovvsf4byd.css';
import '../../css/u/um0giobdc.css';
import '../../css/b/bnc-8d3ms.css';
import '../../css/y/yr1350itd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="q6bm7pbvd"/><path class="ovvsf4byd"/><path class="um0giobdc"/><path class="bnc-8d3ms"/><path class="yr1350itd"/></g>`,
		"fallback": "fmicon:battery-charging-broken",
	});
}

export default Component;
