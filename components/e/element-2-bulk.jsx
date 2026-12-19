import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fh4lmqtdw.css';
import '../../css/x/xed4e-nww.css';
import '../../css/d/dc-gn4p3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fh4lmqtdw"/><path class="xed4e-nww"/><path class="dc-gn4p3d"/></g>`,
		"fallback": "fmicon:element-2-bulk",
	});
}

export default Component;
