import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tzm0ebcag.css';
import '../../css/i/icu8s--qx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="tzm0ebcag"/><path class="icu8s--qx"/></g></g>`,
		"fallback": "fmicon:arrow-down-2-twotone",
	});
}

export default Component;
