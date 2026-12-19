import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rxjhonopj.css';
import '../../css/c/cg5uabcgn.css';
import '../../css/h/hagmz9b9n.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rxjhonopj"/><path class="cg5uabcgn"/><path class="hagmz9b9n"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:zel-zel-outline",
	});
}

export default Component;
