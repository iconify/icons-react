import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m4wlcoikb.css';
import '../../css/j/j55plsb8f.css';
import '../../css/d/d-gdlijwp.css';
import '../../css/p/ppa2_5sus.css';
import '../../css/q/qubokkb-e.css';
import '../../css/e/ewcri5i3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m4wlcoikb"/><path class="j55plsb8f"/><path class="d-gdlijwp"/><path class="ppa2_5sus"/><path class="qubokkb-e"/><path class="ewcri5i3j"/></g>`,
		"fallback": "fmicon:money-2-outline",
	});
}

export default Component;
