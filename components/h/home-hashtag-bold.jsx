import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fw53nyb3p.css';
import '../../css/h/he885zw8m.css';
import '../../css/s/sdxnsprbk.css';
import '../../css/j/j25mbwbhq.css';
import '../../css/d/dfhmwyylg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fw53nyb3p"/><path class="he885zw8m"/><path class="sdxnsprbk"/><path class="j25mbwbhq"/><path class="dfhmwyylg"/></g>`,
		"fallback": "fmicon:home-hashtag-bold",
	});
}

export default Component;
