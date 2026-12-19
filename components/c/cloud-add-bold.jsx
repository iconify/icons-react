import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p522c4b0i.css';
import '../../css/b/brr6ebbqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p522c4b0i"/><path class="brr6ebbqt"/></g>`,
		"fallback": "fmicon:cloud-add-bold",
	});
}

export default Component;
