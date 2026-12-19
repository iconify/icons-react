import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ib9zxr8rx.css';
import '../../css/k/k-1ue0f-l.css';
import '../../css/v/vhh5i0spf.css';
import '../../css/k/k9cnhbqxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ib9zxr8rx"/><path class="k-1ue0f-l"/><path class="vhh5i0spf"/><path class="k9cnhbqxg"/></g>`,
		"fallback": "fmicon:airpod-outline",
	});
}

export default Component;
