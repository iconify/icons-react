import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w5s5gzzmg.css';
import '../../css/s/sfgq-giep.css';
import '../../css/r/rxtwd8t9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w5s5gzzmg"/><path class="sfgq-giep"/><path class="rxtwd8t9h"/></g>`,
		"fallback": "fmicon:forward-15-seconds-bulk",
	});
}

export default Component;
