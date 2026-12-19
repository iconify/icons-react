import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/louy-rb0k.css';
import '../../css/f/f7vjlvb4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="louy-rb0k"/><path class="f7vjlvb4r"/></g>`,
		"fallback": "fmicon:undo-outline",
	});
}

export default Component;
