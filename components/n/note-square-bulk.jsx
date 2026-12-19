import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fd01oov5d.css';
import '../../css/p/p27uyyb3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fd01oov5d"/><path class="p27uyyb3d"/></g>`,
		"fallback": "fmicon:note-square-bulk",
	});
}

export default Component;
