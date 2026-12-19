import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/nsvr9w1et.css';
import '../../css/s/sq7z-7bqy.css';
import '../../css/k/k_57rfk1u.css';
import '../../css/k/k5fr1ybqf.css';
import '../../css/w/wl6qa6_jx.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="nsvr9w1et"/><path class="sq7z-7bqy"/><path class="k_57rfk1u"/><path class="k5fr1ybqf"/><path class="wl6qa6_jx"/></g><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:command-square-twotone",
	});
}

export default Component;
