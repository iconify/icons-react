import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/c7xyve01n.css';
import '../../css/k/kbqtbob1l.css';
import '../../css/r/r6wac6n_a.css';
import '../../css/h/hp4mxrbqk.css';
import '../../css/l/lcctmzbhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="c7xyve01n wm-shadow"/><path class="kbqtbob1l"/><path class="r6wac6n_a"/><path class="hp4mxrbqk"/><path class="lcctmzbhv wm-s"/></g>`,
		"fallback": "withicons-retro:cloud-moon-rain",
	});
}

export default Component;
