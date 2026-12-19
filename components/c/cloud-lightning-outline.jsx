import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k661jqb5a.css';
import '../../css/f/f42437u2g.css';
import '../../css/o/oj2taompu.css';
import '../../css/w/w2d02fbjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k661jqb5a"/><path class="f42437u2g"/><path class="oj2taompu"/><path class="w2d02fbjy"/></g>`,
		"fallback": "fmicon:cloud-lightning-outline",
	});
}

export default Component;
