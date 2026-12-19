import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f7ljfmiev.css';
import '../../css/k/kf861cbkw.css';
import '../../css/x/xfb3r5usd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f7ljfmiev"/><path class="kf861cbkw"/><path class="xfb3r5usd"/></g>`,
		"fallback": "fmicon:forward-10-seconds-bulk",
	});
}

export default Component;
