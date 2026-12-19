import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i3qigib_v.css';
import '../../css/e/ehyj4rb2e.css';
import '../../css/z/z3ebfcbmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i3qigib_v"/><path class="ehyj4rb2e"/><path class="z3ebfcbmv"/></g>`,
		"fallback": "fmicon:sidebar-right-outline",
	});
}

export default Component;
