import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/epalj2blo.css';
import '../../css/d/dii2h1b3s.css';
import '../../css/j/j1a2c8bwj.css';
import '../../css/d/dhjxaem7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="epalj2blo"/><path class="dii2h1b3s"/><path class="j1a2c8bwj"/><path class="dhjxaem7f"/></g>`,
		"fallback": "kineticons:font-size-down",
	});
}

export default Component;
