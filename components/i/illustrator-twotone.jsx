import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/finqymbdi.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/v/vxq3c6_9r.css';
import '../../css/b/baf2r5v9s.css';
import '../../css/v/v3ugaebll.css';
import '../../css/l/l1-l_eocu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="finqymbdi"/><g class="n52mgrb1s"><path class="vxq3c6_9r"/><path class="baf2r5v9s"/><path class="v3ugaebll"/><path class="l1-l_eocu"/></g></g>`,
		"fallback": "fmicon:illustrator-twotone",
	});
}

export default Component;
