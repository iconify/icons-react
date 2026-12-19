import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jo-qaubfi.css';
import '../../css/s/szxhihcjn.css';
import '../../css/q/qk74oyv-z.css';
import '../../css/g/gicb3z31r.css';
import '../../css/m/m6m4vhwgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jo-qaubfi"/><path class="szxhihcjn"/><path class="qk74oyv-z"/><path class="gicb3z31r"/><path class="m6m4vhwgi"/></g>`,
		"fallback": "fmicon:directbox-receive-outline",
	});
}

export default Component;
