import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kuw785wpj.css';
import '../../css/r/r96yo3bqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kuw785wpj"/><path class="r96yo3bqe"/></g>`,
		"fallback": "fmicon:filter-add-bold",
	});
}

export default Component;
