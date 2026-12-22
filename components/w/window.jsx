import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xv5zt7bom.css';
import '../../css/e/ex2x-wcpk.css';
import '../../css/r/rdp0h7icu.css';
import '../../css/c/cp7db9b1z.css';
import '../../css/u/utpsjbc_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xv5zt7bom"/><path class="ex2x-wcpk"/><path class="rdp0h7icu"/><path class="cp7db9b1z"/><path class="utpsjbc_t"/></g>`,
		"fallback": "matita:window",
	});
}

export default Component;
