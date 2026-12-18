import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/e/ecke4jbqs.css';
import '../../css/z/zct49nnxe.css';
import '../../css/l/lwfafccvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="ecke4jbqs"/><path class="zct49nnxe"/><path class="lwfafccvp"/></g>`,
		"fallback": "biskit:euro",
	});
}

export default Component;
