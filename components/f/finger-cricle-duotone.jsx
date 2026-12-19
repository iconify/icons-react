import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/l/l5_s-xbxm.css';
import '../../css/p/pikpznbsm.css';
import '../../css/b/bh1v72iad.css';
import '../../css/h/h8vr6eb6n.css';
import '../../css/e/eg28h-owa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="l5_s-xbxm"/><path class="pikpznbsm"/></g><path class="bh1v72iad"/><path class="h8vr6eb6n"/><path class="eg28h-owa"/></g>`,
		"fallback": "fmicon:finger-cricle-duotone",
	});
}

export default Component;
