import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hkm9oz3ng.css';
import '../../css/p/p0x81tbce.css';
import '../../css/c/ctk2cab9z.css';
import '../../css/j/jkansir4v.css';
import '../../css/y/ynw7wbbza.css';
import '../../css/l/l67jiab4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="hkm9oz3ng"/><path class="p0x81tbce"/><path class="ctk2cab9z"/><path class="jkansir4v"/><path class="ynw7wbbza"/><path class="l67jiab4n"/></g>`,
		"fallback": "fmicon:candle-twotone",
	});
}

export default Component;
