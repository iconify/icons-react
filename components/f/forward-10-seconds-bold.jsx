import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z0ba1kbet.css';
import '../../css/j/jg7ueyr1x.css';
import '../../css/x/xfb3r5usd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z0ba1kbet"/><path class="jg7ueyr1x"/><path class="xfb3r5usd"/></g>`,
		"fallback": "fmicon:forward-10-seconds-bold",
	});
}

export default Component;
