import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kf861cbkw.css';
import '../../css/r/rcgpzrsgw.css';
import '../../css/r/rrt40guao.css';
import '../../css/x/xfb3r5usd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kf861cbkw"/><path class="rcgpzrsgw"/><path class="rrt40guao"/><path class="xfb3r5usd"/></g>`,
		"fallback": "fmicon:backward-10-seconds-outline",
	});
}

export default Component;
