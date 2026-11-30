import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/u8clo1k5m.css';
import '../../css/n/n94wgzbqq.css';
import '../../css/u/uyny3rbnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="u8clo1k5m"/><path class="n94wgzbqq"/><path class="uyny3rbnv"/></g>`,
		"fallback": "kubai-line:hourglass",
	});
}

export default Component;
