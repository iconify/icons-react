import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e6mftraja.css';
import '../../css/q/qrarhmbxx.css';
import '../../css/w/wl-i51bvx.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e6mftraja"/><path class="qrarhmbxx"/><path class="wl-i51bvx"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:location-slash-twotone",
	});
}

export default Component;
