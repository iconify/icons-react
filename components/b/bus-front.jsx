import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mrsbt7qtj.css';
import '../../css/n/ncm3qknht.css';
import '../../css/e/e7i-s4btt.css';
import '../../css/q/qfb5kfbur.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mrsbt7qtj"/><path class="ncm3qknht"/><path class="e7i-s4btt"/><path class="qfb5kfbur"/></g>`,
		"fallback": "kubai-duotone:bus-front",
	});
}

export default Component;
