import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n891z9b6b.css';
import '../../css/d/dozwrdbnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n891z9b6b"/><path class="dozwrdbnn"/></g>`,
		"fallback": "fmicon:brush-3-bold",
	});
}

export default Component;
