import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/yirxaabex.css';
import '../../css/h/hey1usbfq.css';
import '../../css/q/qwen0ubmv.css';
import '../../css/f/f5rs62l2s.css';
import '../../css/i/ihwvx26gw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="yirxaabex"/><path class="hey1usbfq"/><path class="qwen0ubmv"/><path class="f5rs62l2s"/><path class="ihwvx26gw"/></g></g>`,
		"fallback": "fmicon:grid-8-twotone",
	});
}

export default Component;
