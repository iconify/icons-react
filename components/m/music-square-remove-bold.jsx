import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tye0eobsx.css';
import '../../css/l/lm73byj8a.css';
import '../../css/t/t_-hrvm1n.css';
import '../../css/o/o2oun66qg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tye0eobsx"/><path class="lm73byj8a"/><path class="t_-hrvm1n"/><path class="o2oun66qg"/></g>`,
		"fallback": "fmicon:music-square-remove-bold",
	});
}

export default Component;
