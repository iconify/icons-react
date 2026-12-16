import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/jhzeqz-kk.css';
import '../../css/k/krnf_lb1i.css';
import '../../css/s/sdaucgb_l.css';
import '../../css/p/p6mlesgjp.css';
import '../../css/z/zqam9-b2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="jhzeqz-kk wm-deco"/><path class="krnf_lb1i wm-deco"/><path class="sdaucgb_l wm-deco"/><path class="p6mlesgjp wm-k"/><path class="wm-a zqam9-b2u"/></g>`,
		"fallback": "withicons:pear-blueprint",
	});
}

export default Component;
