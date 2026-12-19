import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vfd1-slxa.css';
import '../../css/q/qwq6f0xiz.css';
import '../../css/h/hy4x90b4g.css';
import '../../css/t/tsiufjb-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vfd1-slxa"/><path class="qwq6f0xiz"/><path class="hy4x90b4g"/><path class="tsiufjb-i"/></g>`,
		"fallback": "fmicon:lamp-slash-bulk",
	});
}

export default Component;
