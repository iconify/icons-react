import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/adn2zpb7g.css';
import '../../css/w/w8h98ccnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="adn2zpb7g"/><path class="w8h98ccnd"/></g>`,
		"fallback": "fmicon:cloud-outline",
	});
}

export default Component;
