import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eit5zccsw.css';
import '../../css/c/c-fm8xo4c.css';
import '../../css/g/gif758bvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eit5zccsw"/><path class="c-fm8xo4c"/><path class="gif758bvi"/></g>`,
		"fallback": "fmicon:save-2-outline",
	});
}

export default Component;
