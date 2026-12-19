import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/e/eishpgbfq.css';
import '../../css/t/t08j5yq1u.css';
import '../../css/f/fxe_t0j1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="eishpgbfq"/><path class="t08j5yq1u"/><path class="fxe_t0j1y"/></g>`,
		"fallback": "fmicon:send-square-outline",
	});
}

export default Component;
