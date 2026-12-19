import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sbrsgcc3c.css';
import '../../css/f/fklue-b_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sbrsgcc3c"/><path class="fklue-b_i"/></g>`,
		"fallback": "fmicon:note-school-learning-outline",
	});
}

export default Component;
