import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dkhdm8jua.css';
import '../../css/p/p8_4x5d0c.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/k/k6go79thk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dkhdm8jua"/><path class="p8_4x5d0c"/><path class="xlsmkfbjl"/><path class="k6go79thk"/></g>`,
		"fallback": "fmicon:book-outline",
	});
}

export default Component;
