import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r5dg0z1le.css';
import '../../css/j/j73a4nbdt.css';
import '../../css/i/i4m82hbrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r5dg0z1le"/><path class="j73a4nbdt"/><path class="i4m82hbrv"/></g>`,
		"fallback": "fmicon:align-bottom-bulk",
	});
}

export default Component;
