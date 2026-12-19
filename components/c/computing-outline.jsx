import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i3qigib_v.css';
import '../../css/w/wozi7r_gg.css';
import '../../css/e/e2pbidcgc.css';
import '../../css/s/sv364bb-z.css';
import '../../css/g/glwwmsgdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i3qigib_v"/><path class="wozi7r_gg"/><path class="e2pbidcgc"/><path class="sv364bb-z"/><path class="glwwmsgdz"/></g>`,
		"fallback": "fmicon:computing-outline",
	});
}

export default Component;
