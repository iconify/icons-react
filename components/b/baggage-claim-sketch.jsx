import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u_f57ld8u.css';
import '../../css/y/y51ycf7ke.css';
import '../../css/h/hwioptbpx.css';
import '../../css/j/jdpe5mb2x.css';
import '../../css/b/b54q35byb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="u_f57ld8u"/><path class="wm-k y51ycf7ke"/><path class="hwioptbpx wm-a"/><path class="jdpe5mb2x wm-k"/><path class="b54q35byb wm-a"/></g>`,
		"fallback": "withicons:baggage-claim-sketch",
	});
}

export default Component;
