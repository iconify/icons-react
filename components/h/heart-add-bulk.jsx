import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gkknzubcw.css';
import '../../css/h/hro6z25pa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gkknzubcw"/><path class="hro6z25pa"/></g>`,
		"fallback": "fmicon:heart-add-bulk",
	});
}

export default Component;
