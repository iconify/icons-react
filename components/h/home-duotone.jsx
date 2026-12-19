import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/l3aynsrje.css';
import '../../css/w/wgc-bccfz.css';
import '../../css/x/xv7oy2bxh.css';
import '../../css/m/m07jkvyjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="l3aynsrje"/><path class="wgc-bccfz"/></g><path class="xv7oy2bxh"/><path class="m07jkvyjb"/></g>`,
		"fallback": "fmicon:home-duotone",
	});
}

export default Component;
