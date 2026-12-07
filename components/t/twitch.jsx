import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a752dxb3o.css';
import '../../css/e/erxdjrb9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a752dxb3o"/><path class="erxdjrb9p"/></g>`,
		"fallback": "reicon:twitch",
	});
}

export default Component;
