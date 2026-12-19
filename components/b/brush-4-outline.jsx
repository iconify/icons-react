import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mk5abybpu.css';
import '../../css/o/oyy-mbc3e.css';
import '../../css/i/ixgjqvbdp.css';
import '../../css/l/lchi3kbkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mk5abybpu"/><path class="oyy-mbc3e"/><path class="ixgjqvbdp"/><path class="lchi3kbkh"/></g>`,
		"fallback": "fmicon:brush-4-outline",
	});
}

export default Component;
