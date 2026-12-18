import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o5-t1_bzs.css';
import '../../css/y/yp7lmebkq.css';
import '../../css/v/vmzkp_btc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="o5-t1_bzs"/><path class="yp7lmebkq"/><line x1="3" x2="21" y1="20.75" y2="20.75"/><circle class="vmzkp_btc"/></g>`,
		"fallback": "nodo:person-laptop",
	});
}

export default Component;
