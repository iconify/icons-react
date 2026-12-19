import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j4a951bdq.css';
import '../../css/w/wcb_37byu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j4a951bdq"/><path class="wcb_37byu"/></g>`,
		"fallback": "fmicon:shapes-2-bulk",
	});
}

export default Component;
