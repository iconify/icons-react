import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwnpgv3-c.css';
import '../../css/x/xion5pbdh.css';
import '../../css/u/uege8vbyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwnpgv3-c"/><path class="xion5pbdh"/><path class="uege8vbyu"/></g>`,
		"fallback": "fmicon:money-forbidden-bold",
	});
}

export default Component;
