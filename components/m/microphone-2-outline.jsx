import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wchjk4bhz.css';
import '../../css/y/yeunm57py.css';
import '../../css/d/d94-1l0-x.css';
import '../../css/o/ohilp_bwo.css';
import '../../css/a/axpk68-xk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wchjk4bhz"/><path class="yeunm57py"/><path class="d94-1l0-x"/><path class="ohilp_bwo"/><path class="axpk68-xk"/></g>`,
		"fallback": "fmicon:microphone-2-outline",
	});
}

export default Component;
