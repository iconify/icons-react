import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qrz2kgssm.css';
import '../../css/h/hydjv8gpb.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="qrz2kgssm"/><path transform="translate(-.664 -.664)scale(1.083)" class="hydjv8gpb"/></g>`,
		"fallback": "kubai-duotone:castle",
	});
}

export default Component;
