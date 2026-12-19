import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f9jbmvbcm.css';
import '../../css/p/p1irntr6i.css';
import '../../css/p/pkku2xvxu.css';
import '../../css/u/u1qaq-bxq.css';
import '../../css/i/i5m_hfb1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f9jbmvbcm"/><path class="p1irntr6i"/><path class="pkku2xvxu"/><path class="u1qaq-bxq"/><path class="i5m_hfb1u"/></g>`,
		"fallback": "fmicon:gallery-slash-outline",
	});
}

export default Component;
