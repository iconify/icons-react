import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mf87sibjp.css';
import '../../css/q/q5jh4xbhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mf87sibjp"/><path class="q5jh4xbhw"/></g>`,
		"fallback": "fmicon:note-bold",
	});
}

export default Component;
