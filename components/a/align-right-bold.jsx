import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fgi7fjyfa.css';
import '../../css/s/sipycabxv.css';
import '../../css/f/fixxy4gyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fgi7fjyfa"/><path class="sipycabxv"/><path class="fixxy4gyt"/></g>`,
		"fallback": "fmicon:align-right-bold",
	});
}

export default Component;
