import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tzy7zk6ir.css';
import '../../css/h/h5076b9en.css';
import '../../css/j/jd3xtjbcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tzy7zk6ir"/><path class="h5076b9en"/><path class="jd3xtjbcr"/></g>`,
		"fallback": "fmicon:device-message-bold",
	});
}

export default Component;
