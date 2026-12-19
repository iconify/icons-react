import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o7j8-pbjx.css';
import '../../css/a/a06pi8bod.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o7j8-pbjx"/><path class="a06pi8bod"/></g>`,
		"fallback": "fmicon:image-bold",
	});
}

export default Component;
