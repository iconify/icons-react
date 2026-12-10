import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s1h7jpbuk.css';
import '../../css/g/g980yjypj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s1h7jpbuk"/><path class="g980yjypj"/></g>`,
		"fallback": "pullo:bell-plus-duotone",
	});
}

export default Component;
