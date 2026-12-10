import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p-b9z-xjy.css';
import '../../css/t/t2-30ruft.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p-b9z-xjy"/><path class="t2-30ruft"/></g>`,
		"fallback": "pullo:clock-slash-duotone",
	});
}

export default Component;
