import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/nxyig10vf.css';
import '../../css/j/jv8822byf.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="nxyig10vf"/><path class="jv8822byf"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:litecoin-ltc",
	});
}

export default Component;
