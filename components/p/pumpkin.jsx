import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bupomks_k.css';
import '../../css/i/i2wl9xbsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bupomks_k"/><path class="i2wl9xbsg"/></g>`,
		"fallback": "nodo:pumpkin",
	});
}

export default Component;
