import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rz6ww46am.css';
import '../../css/h/hyuabf6xb.css';
import '../../css/t/tamzdhb8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rz6ww46am"/><path class="hyuabf6xb"/><path class="tamzdhb8j"/></g>`,
		"fallback": "fmicon:speaker-outline",
	});
}

export default Component;
