import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/z/z6vsw_b9b.css';
import '../../css/k/kszirbqnq.css';
import '../../css/v/v3t0r-b5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="z6vsw_b9b"/></g><path class="kszirbqnq"/><path class="v3t0r-b5k"/></g>`,
		"fallback": "fmicon:minus-cirlce-duotone",
	});
}

export default Component;
