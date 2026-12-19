import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y-h-9zblw.css';
import '../../css/w/w36ok-bcn.css';
import '../../css/h/hf7o8acbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y-h-9zblw"/><path class="w36ok-bcn"/><path class="hf7o8acbg"/></g>`,
		"fallback": "fmicon:cloud-change-outline",
	});
}

export default Component;
