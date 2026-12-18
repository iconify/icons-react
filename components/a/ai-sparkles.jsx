import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/c/cp29prb8r.css';
import '../../css/g/gyc8b3gcd.css';
import '../../css/l/lgndc7beg.css';
import '../../css/b/bb9-j63zb.css';
import '../../css/q/qh05kjbua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="cp29prb8r"/><path class="gyc8b3gcd"/><path class="lgndc7beg"/><path class="bb9-j63zb"/><path class="qh05kjbua"/></g>`,
		"fallback": "biskit:ai-sparkles",
	});
}

export default Component;
