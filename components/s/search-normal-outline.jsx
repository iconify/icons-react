import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a6_sfxbgj.css';
import '../../css/q/qd1bvo_9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a6_sfxbgj"/><path class="qd1bvo_9m"/></g>`,
		"fallback": "fmicon:search-normal-outline",
	});
}

export default Component;
