import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zxb4seb0c.css';
import '../../css/p/pm_5d5xwl.css';
import '../../css/k/kikfdab-o.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="zxb4seb0c"/><path transform="translate(-.664 -.664)scale(1.083)" class="pm_5d5xwl"/><path transform="translate(-.664 -.664)scale(1.083)" class="kikfdab-o"/></g>`,
		"fallback": "kubai-duotone:siren",
	});
}

export default Component;
