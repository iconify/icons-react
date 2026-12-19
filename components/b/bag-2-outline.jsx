import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rhaf61jbm.css';
import '../../css/p/pc-ft9b2y.css';
import '../../css/i/i42wszcdc.css';
import '../../css/o/omoxcjbdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rhaf61jbm"/><path class="pc-ft9b2y"/><path class="i42wszcdc"/><path class="omoxcjbdo"/></g>`,
		"fallback": "fmicon:bag-2-outline",
	});
}

export default Component;
