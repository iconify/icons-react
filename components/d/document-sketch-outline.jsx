import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g56bh1bhs.css';
import '../../css/s/s0jv_x9xo.css';
import '../../css/j/j3c8g4l3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g56bh1bhs"/><path class="s0jv_x9xo"/><path class="j3c8g4l3l"/></g>`,
		"fallback": "fmicon:document-sketch-outline",
	});
}

export default Component;
