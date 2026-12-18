import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bn4n2ybpd.css';
import '../../css/l/lei732bka.css';
import '../../css/m/ms_2x-bgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="3" y1="5.5" y2="21"/><line x1="21" x2="21" y1="5.5" y2="21"/><path class="bn4n2ybpd"/><circle class="lei732bka"/><path class="ms_2x-bgf"/></g>`,
		"fallback": "nodo:high-jump",
	});
}

export default Component;
