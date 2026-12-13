import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xn2wacb6t.css';
import '../../css/c/c5_zfeqjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary xn2wacb6t"/><path class="c5_zfeqjf primary"/></g>`,
		"fallback": "iconaut:webflow-duotone",
	});
}

export default Component;
