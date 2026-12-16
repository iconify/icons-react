import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qve3meban.css';
import '../../css/p/phh-hob2t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qve3meban secondary"/><path class="phh-hob2t primary"/></g>`,
		"fallback": "iconaut:print-landscape-long-duotone",
	});
}

export default Component;
