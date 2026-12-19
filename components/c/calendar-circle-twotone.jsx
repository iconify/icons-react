import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/ywtcg8v8a.css';
import '../../css/d/d6llcrbuh.css';
import '../../css/t/t30od-waf.css';
import '../../css/j/jwy7dh8br.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="ywtcg8v8a"/><path class="d6llcrbuh"/><path class="t30od-waf"/><path class="jwy7dh8br"/></g></g>`,
		"fallback": "fmicon:calendar-circle-twotone",
	});
}

export default Component;
