import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u77zkhhyo.css';
import '../../css/f/f1ps6b2ql.css';
import '../../css/f/fuzlvxu_s.css';
import '../../css/d/d_i65h2zx.css';
import '../../css/u/uq824634h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u77zkhhyo"/><path class="f1ps6b2ql"/><path class="fuzlvxu_s"/><path class="d_i65h2zx"/><path class="uq824634h"/></g>`,
		"fallback": "fmicon:messages-4-outline",
	});
}

export default Component;
