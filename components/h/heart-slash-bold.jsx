import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/smhtqf54s.css';
import '../../css/o/ocekmzksf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="smhtqf54s"/><path class="ocekmzksf"/></g>`,
		"fallback": "fmicon:heart-slash-bold",
	});
}

export default Component;
