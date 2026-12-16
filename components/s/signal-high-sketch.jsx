import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fn1uedc3w.css';
import '../../css/p/ptg9utb3o.css';
import '../../css/h/hp-gu8klm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="fn1uedc3w wm-k"/><path class="ptg9utb3o wm-k"/><path class="hp-gu8klm wm-a"/></g>`,
		"fallback": "withicons:signal-high-sketch",
	});
}

export default Component;
