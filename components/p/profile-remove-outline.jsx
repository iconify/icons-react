import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h6nes-d-r.css';
import '../../css/b/bk1io5_yt.css';
import '../../css/j/jov0hobyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h6nes-d-r"/><path class="bk1io5_yt"/><path class="jov0hobyy"/></g>`,
		"fallback": "fmicon:profile-remove-outline",
	});
}

export default Component;
