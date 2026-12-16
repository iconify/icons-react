import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/frby3ilqy.css';
import '../../css/f/ftwe70brd.css';
import '../../css/e/e6qrcmbeg.css';
import '../../css/o/o8eq6co4v.css';
import '../../css/z/z3ru-dyvr.css';
import '../../css/x/xmvc4wbvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="frby3ilqy wm-shadow"/><path class="ftwe70brd wm-k"/><path class="e6qrcmbeg wm-k"/><path class="o8eq6co4v wm-k"/><path class="wm-k z3ru-dyvr"/><path class="wm-k xmvc4wbvb"/></g>`,
		"fallback": "withicons-gothic:signal-zero",
	});
}

export default Component;
