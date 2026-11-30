import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ufi2f0_ka.css';
import '../../css/a/a3hbecbxx.css';
import '../../css/d/d_sts8kwb.css';
import '../../css/t/tzkuq4bgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ufi2f0_ka"/><path class="a3hbecbxx"/><path class="d_sts8kwb"/><path class="tzkuq4bgt"/></g>`,
		"fallback": "kineticons:circle-arrow-out-down-left-duotone",
	});
}

export default Component;
