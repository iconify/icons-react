import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/ktwzlfb0h.css';
import '../../css/y/yt4-ymy9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ktwzlfb0h"/><path class="yt4-ymy9o"/></g>`,
		"fallback": "fmicon:document-code-2-bold",
	});
}

export default Component;
