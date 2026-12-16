import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zfwns2usd.css';
import '../../css/p/p5y0n3b6s.css';
import '../../css/a/a3as68b0g.css';
import '../../css/b/b25o0sbpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k zfwns2usd"/><path class="p5y0n3b6s wm-a"/><path class="a3as68b0g wm-k"/><path class="b25o0sbpd wm-a"/></g>`,
		"fallback": "withicons:arrow-right-left-sketch",
	});
}

export default Component;
