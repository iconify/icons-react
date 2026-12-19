import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r1n3_7bgz.css';
import '../../css/j/jeo7sob8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r1n3_7bgz"/><path class="jeo7sob8f"/></g>`,
		"fallback": "fmicon:direct-down-bulk",
	});
}

export default Component;
