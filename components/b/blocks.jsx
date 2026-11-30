import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zmwckzb8p.css';
import '../../css/h/hz1hbbckb.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="zmwckzb8p"/><path transform="translate(-.664 -.664)scale(1.083)" class="hz1hbbckb"/></g>`,
		"fallback": "kubai-duotone:blocks",
	});
}

export default Component;
