import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/krffg2bub.css';
import '../../css/y/ywzlf8b1m.css';
import '../../css/r/rebeo_bip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="5.5" y2="5.5"/><line x1="3.5" x2="20.5" y1="12" y2="12"/><line x1="3.5" x2="8" y1="18.5" y2="18.5"/><circle class="krffg2bub"/><circle class="ywzlf8b1m"/><circle class="rebeo_bip"/></g>`,
		"fallback": "nodo:text-truncate",
	});
}

export default Component;
