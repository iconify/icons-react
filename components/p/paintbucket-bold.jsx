import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o4eu-ac5h.css';
import '../../css/d/dwrhg-b5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o4eu-ac5h"/><path class="dwrhg-b5z"/></g>`,
		"fallback": "fmicon:paintbucket-bold",
	});
}

export default Component;
