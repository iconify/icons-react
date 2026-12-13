import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a25a8xd8u.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l-2uo4b0t.css';
import '../../css/w/wubl14bpl.css';
import '../../css/o/o-hyf0yes.css';
import '../../css/w/w2cdp8b0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a25a8xd8u secondary"/><g class="dt0cm9dhy primary"><path class="l-2uo4b0t"/><path class="wubl14bpl"/><path class="o-hyf0yes"/><path class="w2cdp8b0r"/></g>`,
		"fallback": "iconaut:timer-off-duo",
	});
}

export default Component;
