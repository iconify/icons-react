import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ea691hbvg.css';
import '../../css/i/inov6u0lw.css';
import '../../css/m/mgfeh9bur.css';
import '../../css/f/ft7cql5ow.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ea691hbvg"/><path class="inov6u0lw"/><path class="mgfeh9bur"/><path class="ft7cql5ow"/></g>`,
		"fallback": "kubai-duotone:crt-monitor",
	});
}

export default Component;
