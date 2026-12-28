import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w07avqqln.css';
import '../../css/t/tp1lwkbxq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w07avqqln"/><path class="tp1lwkbxq"/></g>`,
		"fallback": "thesvg:augment-code",
	});
}

export default Component;
