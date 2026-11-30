import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gwjg629bg.css';
import '../../css/f/fv_5n8xdj.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="gwjg629bg"/><path transform="translate(-.664 -.664)scale(1.083)" class="fv_5n8xdj"/></g>`,
		"fallback": "kubai-duotone:layout-grid",
	});
}

export default Component;
