import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/r/r3v3yrn8d.css';
import '../../css/c/cgtdcrs0u.css';
import '../../css/a/asn6bj62l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="r3v3yrn8d"/><path class="cgtdcrs0u"/></g><path class="asn6bj62l"/></g>`,
		"fallback": "fmicon:export-twotone",
	});
}

export default Component;
