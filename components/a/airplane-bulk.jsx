import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r4essl74e.css';
import '../../css/o/osbe2abhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r4essl74e"/><path class="osbe2abhw"/></g>`,
		"fallback": "fmicon:airplane-bulk",
	});
}

export default Component;
