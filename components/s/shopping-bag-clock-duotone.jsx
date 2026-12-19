import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/or5gidbdp.css';
import '../../css/x/xa2oqsgor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="or5gidbdp secondary"/><path class="primary xa2oqsgor"/></g>`,
		"fallback": "iconaut:shopping-bag-clock-duotone",
	});
}

export default Component;
