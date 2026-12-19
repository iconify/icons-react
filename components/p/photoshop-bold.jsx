import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kqgn3obga.css';
import '../../css/d/dzwf8hb9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kqgn3obga"/><path class="dzwf8hb9s"/></g>`,
		"fallback": "fmicon:photoshop-bold",
	});
}

export default Component;
