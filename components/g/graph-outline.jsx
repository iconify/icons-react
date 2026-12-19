import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o7etlcb1e.css';
import '../../css/y/yx5i01exk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o7etlcb1e"/><path class="yx5i01exk"/></g>`,
		"fallback": "fmicon:graph-outline",
	});
}

export default Component;
