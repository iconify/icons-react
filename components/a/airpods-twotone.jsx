import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w9t4z51wu.css';
import '../../css/k/kknr5uh8i.css';
import '../../css/q/quvyvkb5d.css';
import '../../css/i/i_d4cmbde.css';
import '../../css/t/trtz7obgt.css';
import '../../css/g/gq98xxt3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="w9t4z51wu"/><path class="kknr5uh8i"/><path class="quvyvkb5d"/><path class="i_d4cmbde"/><path class="trtz7obgt"/><path class="gq98xxt3r"/></g>`,
		"fallback": "fmicon:airpods-twotone",
	});
}

export default Component;
