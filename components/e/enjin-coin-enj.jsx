import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/k/ky7x4o8ki.css';
import '../../css/v/v618quafu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="ky7x4o8ki"/><path class="v618quafu"/></g>`,
		"fallback": "fmicon:enjin-coin-enj",
	});
}

export default Component;
