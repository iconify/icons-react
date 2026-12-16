import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q4lcxgbpz.css';
import '../../css/r/ru8ey_ffl.css';
import '../../css/q/q6tkc0bjx.css';
import '../../css/s/sv2ge1bov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q4lcxgbpz"/><path class="ru8ey_ffl wm-a"/><path class="q6tkc0bjx"/><path class="sv2ge1bov wm-a"/></g>`,
		"fallback": "withicons:sleigh-duo",
	});
}

export default Component;
