import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z4pr2_bka.css';
import '../../css/b/bmwqn_w7z.css';
import '../../css/q/qnisa3_6k.css';
import '../../css/t/tontm0bys.css';
import '../../css/s/s5lennb5r.css';
import '../../css/p/ptil-cc-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow z4pr2_bka"/><path class="bmwqn_w7z"/><path class="qnisa3_6k"/><path class="tontm0bys"/><path class="s5lennb5r"/><path class="ptil-cc-j wm-s"/></g>`,
		"fallback": "withicons-retro:shopping-cart-x",
	});
}

export default Component;
