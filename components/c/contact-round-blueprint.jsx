import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/z/zhbiqfbjj.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/g/g5_x70buo.css';
import '../../css/h/hcj6-sbll.css';
import '../../css/k/k-z3g5b2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco zhbiqfbjj"/><path class="cf3uzcrzx wm-deco"/><path class="g5_x70buo wm-k"/><path class="hcj6-sbll wm-a"/><path class="k-z3g5b2i wm-k"/></g>`,
		"fallback": "withicons:contact-round-blueprint",
	});
}

export default Component;
