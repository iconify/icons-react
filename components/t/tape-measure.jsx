import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m0ccybcjr.css';
import '../../css/n/ntww4mbjb.css';
import '../../css/w/wnj_or3ha.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="m0ccybcjr"/><path transform="translate(-.664 -.664)scale(1.083)" class="ntww4mbjb"/><path transform="translate(-.664 -.664)scale(1.083)" class="wnj_or3ha"/></g>`,
		"fallback": "kubai-duotone:tape-measure",
	});
}

export default Component;
