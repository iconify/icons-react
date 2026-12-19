import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wvmqxl5zq.css';
import '../../css/a/a-ltxxo4b.css';
import '../../css/w/w5feo4b1n.css';
import '../../css/g/gpt63btxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="wvmqxl5zq"/><path class="a-ltxxo4b"/><path class="w5feo4b1n"/><path class="gpt63btxh"/></g>`,
		"fallback": "fmicon:educare-ekt-broken",
	});
}

export default Component;
