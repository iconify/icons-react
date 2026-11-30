import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vkowvft_m.css';
import '../../css/z/z_3k29bcy.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="vkowvft_m"/><path transform="translate(-.664 -.664)scale(1.083)" class="z_3k29bcy"/></g>`,
		"fallback": "kubai-duotone:sparkle",
	});
}

export default Component;
