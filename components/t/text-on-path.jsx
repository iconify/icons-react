import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kxnwt1b9e.css';
import '../../css/w/w1utb6b2p.css';
import '../../css/l/lb1zj4dew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kxnwt1b9e"/><line x1="12" x2="12" y1="4.5" y2="10.5"/><line x1="8.5" x2="15.5" y1="4.5" y2="4.5"/><circle class="w1utb6b2p"/><circle class="lb1zj4dew"/></g>`,
		"fallback": "nodo:text-on-path",
	});
}

export default Component;
