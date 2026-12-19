import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/c/cr3iw90du.css';
import '../../css/k/ka85uxb8g.css';
import '../../css/s/sokq3-bsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y-bm-6g9s"/><path class="cr3iw90du"/><path class="ka85uxb8g"/><path class="sokq3-bsg"/></g>`,
		"fallback": "fmicon:directbox-default-2-twotone",
	});
}

export default Component;
