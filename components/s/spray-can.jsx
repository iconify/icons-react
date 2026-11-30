import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkopc2b9x.css';
import '../../css/j/j7pdfjstf.css';
import '../../css/v/v67vqg6il.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="zkopc2b9x"/><path transform="translate(-.664 -.664)scale(1.083)" class="j7pdfjstf"/><path transform="translate(-.664 -.664)scale(1.083)" class="v67vqg6il"/></g>`,
		"fallback": "kubai-duotone:spray-can",
	});
}

export default Component;
