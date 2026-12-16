import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bibgrt1nn.css';
import '../../css/a/adxopfl9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bibgrt1nn secondary"/><path class="adxopfl9c primary"/></g>`,
		"fallback": "iconaut:two-finger-hold-duotone",
	});
}

export default Component;
