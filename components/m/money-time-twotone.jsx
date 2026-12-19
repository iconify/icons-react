import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qshi8wbvv.css';
import '../../css/c/c7ass9but.css';
import '../../css/l/lmxj6_e-i.css';
import '../../css/s/sowvguqkw.css';
import '../../css/o/o4j2t92bd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qshi8wbvv"/><path class="c7ass9but"/><path class="lmxj6_e-i"/><path class="sowvguqkw"/><path class="o4j2t92bd"/></g>`,
		"fallback": "fmicon:money-time-twotone",
	});
}

export default Component;
