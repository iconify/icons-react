import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/cw6dr933h.css';
import '../../css/k/kmjk06qff.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="cw6dr933h"/><path class="kmjk06qff"/></g><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:litecoin-ltc-twotone",
	});
}

export default Component;
