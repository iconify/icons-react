import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c_djbpbll.css';
import '../../css/m/m2hrf524x.css';
import '../../css/w/wwlaqcchi.css';
import '../../css/h/hrq1g_b2m.css';
import '../../css/z/zgr8l9bxl.css';
import '../../css/d/df8q21bie.css';
import '../../css/e/e-piro8ef.css';
import '../../css/t/tsin6eihw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c_djbpbll"/><path class="m2hrf524x"/><path class="wwlaqcchi"/><path class="hrq1g_b2m"/><path class="zgr8l9bxl"/><path class="df8q21bie"/><path class="e-piro8ef"/><path class="tsin6eihw"/></g>`,
		"fallback": "fmicon:pen-tool-2-outline",
	});
}

export default Component;
