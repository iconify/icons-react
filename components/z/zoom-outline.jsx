import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z25q8jb0t.css';
import '../../css/j/j1hcaabks.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z25q8jb0t"/><path class="j1hcaabks"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:zoom-outline",
	});
}

export default Component;
