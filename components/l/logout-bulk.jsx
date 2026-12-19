import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vb-4n2b0e.css';
import '../../css/i/ikmuwdbfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vb-4n2b0e"/><path class="ikmuwdbfh"/></g>`,
		"fallback": "fmicon:logout-bulk",
	});
}

export default Component;
