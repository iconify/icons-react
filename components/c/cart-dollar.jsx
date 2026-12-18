import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/af3lk0bkv.css';
import '../../css/q/q0jc8obxd.css';
import '../../css/y/ypbxosbte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="af3lk0bkv"/><circle class="q0jc8obxd"/><path class="ypbxosbte"/></g>`,
		"fallback": "nodo:cart-dollar",
	});
}

export default Component;
