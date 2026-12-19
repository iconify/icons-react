import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eh-ijievl.css';
import '../../css/v/vjz9abclg.css';
import '../../css/i/insz7ibhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eh-ijievl"/><path class="vjz9abclg"/><path class="insz7ibhb"/></g>`,
		"fallback": "fmicon:teacher-outline",
	});
}

export default Component;
