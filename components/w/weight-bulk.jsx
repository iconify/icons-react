import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vdokh1b3r.css';
import '../../css/a/anerwraeu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vdokh1b3r"/><path class="anerwraeu"/></g>`,
		"fallback": "fmicon:weight-bulk",
	});
}

export default Component;
