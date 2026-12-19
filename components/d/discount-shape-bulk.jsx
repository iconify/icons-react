import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r-gpb0b8e.css';
import '../../css/h/hr-c0fbim.css';
import '../../css/a/ax34zlq4r.css';
import '../../css/a/ai6gnmb9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r-gpb0b8e"/><path class="hr-c0fbim"/><path class="ax34zlq4r"/><path class="ai6gnmb9i"/></g>`,
		"fallback": "fmicon:discount-shape-bulk",
	});
}

export default Component;
