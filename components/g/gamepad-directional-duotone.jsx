import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bb085xmra.css';
import '../../css/w/wb2y39uwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bb085xmra secondary"/><path class="primary wb2y39uwq"/></g>`,
		"fallback": "iconaut:gamepad-directional-duotone",
	});
}

export default Component;
