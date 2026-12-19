import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/d/d28u3_jhy.css';
import '../../css/r/rv-pdb6dn.css';
import '../../css/r/r36a-2g-t.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o_l1ubv1g.css';
import '../../css/d/djb4zvbmp.css';
import '../../css/v/vixh3bc-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="d28u3_jhy"/><path class="rv-pdb6dn"/><path class="r36a-2g-t"/><g class="n52mgrb1s"><path class="o_l1ubv1g"/><path class="djb4zvbmp"/></g><path class="vixh3bc-j"/></g>`,
		"fallback": "fmicon:status-up-twotone",
	});
}

export default Component;
