import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s37qc2b5i.css';
import '../../css/x/xbykggbda.css';
import '../../css/e/e4huvq9ck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s37qc2b5i"/><path class="xbykggbda"/><path class="e4huvq9ck"/></g>`,
		"fallback": "fmicon:shield-slash-bold",
	});
}

export default Component;
