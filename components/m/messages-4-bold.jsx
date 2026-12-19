import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wae_2t81f.css';
import '../../css/q/qobvbpslq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wae_2t81f"/><path class="qobvbpslq"/></g>`,
		"fallback": "fmicon:messages-4-bold",
	});
}

export default Component;
