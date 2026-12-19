import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e-nlzkaik.css';
import '../../css/z/z0f5wub1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e-nlzkaik"/><path class="z0f5wub1w"/></g>`,
		"fallback": "fmicon:musicnote-bulk",
	});
}

export default Component;
