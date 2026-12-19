import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fr43s1adj.css';
import '../../css/i/i9cutrbqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fr43s1adj"/><path class="i9cutrbqg"/></g>`,
		"fallback": "fmicon:text-bold-outline",
	});
}

export default Component;
