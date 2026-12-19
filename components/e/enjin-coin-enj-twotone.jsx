import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/ta8pa9bwc.css';
import '../../css/i/i6aavgbmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="ta8pa9bwc"/><path class="i6aavgbmr"/></g></g>`,
		"fallback": "fmicon:enjin-coin-enj-twotone",
	});
}

export default Component;
