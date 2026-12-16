import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wlrme2bnm.css';
import '../../css/c/cb39kxhhw.css';
import '../../css/p/p2xrrab_o.css';
import '../../css/b/bsu4m3b7a.css';
import '../../css/y/yw-w0efdv.css';
import '../../css/t/to66sccrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wlrme2bnm wm-shadow"/><path class="cb39kxhhw"/><path class="p2xrrab_o"/><path class="bsu4m3b7a"/><path class="yw-w0efdv"/><path class="to66sccrr wm-s"/></g>`,
		"fallback": "withicons-retro:git-cherry-pick",
	});
}

export default Component;
