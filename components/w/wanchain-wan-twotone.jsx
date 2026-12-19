import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/t9z6zub3p.css';
import '../../css/s/sta70pu3y.css';
import '../../css/m/m1smi-6jo.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="t9z6zub3p"/><path class="sta70pu3y"/></g><path class="m1smi-6jo"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:wanchain-wan-twotone",
	});
}

export default Component;
