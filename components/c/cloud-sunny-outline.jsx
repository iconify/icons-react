import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/twsqixbvi.css';
import '../../css/x/x1oloprlz.css';
import '../../css/w/w8h98ccnd.css';
import '../../css/k/kzoiqbcya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="twsqixbvi"/><path class="x1oloprlz"/><path class="w8h98ccnd"/><path class="kzoiqbcya"/></g>`,
		"fallback": "fmicon:cloud-sunny-outline",
	});
}

export default Component;
