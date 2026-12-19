import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k3mcqbkxc.css';
import '../../css/d/diz3ncrjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k3mcqbkxc"/><path class="diz3ncrjk"/></g>`,
		"fallback": "fmicon:24-support-bold",
	});
}

export default Component;
