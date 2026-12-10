import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z6aj9xfcj.css';
import '../../css/n/nisbevblj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z6aj9xfcj"/><path class="nisbevblj"/></g>`,
		"fallback": "pullo:clipboard-plus-duotone",
	});
}

export default Component;
