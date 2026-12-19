import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xqcjxtbmv.css';
import '../../css/l/lj7x1gv_l.css';
import '../../css/o/od8e-wbwp.css';
import '../../css/l/lwi9rsbms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="xqcjxtbmv"/><path class="lj7x1gv_l"/><path class="od8e-wbwp"/><path class="lwi9rsbms"/></g></g>`,
		"fallback": "fmicon:global-twotone",
	});
}

export default Component;
