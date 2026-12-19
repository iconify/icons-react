import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqlrc4b3k.css';
import '../../css/e/eqz6r008c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gqlrc4b3k"/><path class="eqz6r008c"/></g>`,
		"fallback": "fmicon:line-arrow-left-outline",
	});
}

export default Component;
