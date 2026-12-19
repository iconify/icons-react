import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tclgv8jzb.css';
import '../../css/z/zdpc9_yoa.css';
import '../../css/r/rec942bmv.css';
import '../../css/r/r53td_awd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="tclgv8jzb"/><path class="zdpc9_yoa"/></g><path class="rec942bmv"/><path class="r53td_awd"/></g>`,
		"fallback": "fmicon:arrow-swap-horizontal-twotone",
	});
}

export default Component;
