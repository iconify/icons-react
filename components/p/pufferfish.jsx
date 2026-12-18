import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xlmz24b_r.css';
import '../../css/q/qr0xkeagi.css';
import '../../css/b/b5sk7cfnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xlmz24b_r"/><circle class="qr0xkeagi"/><path class="b5sk7cfnu"/></g>`,
		"fallback": "nodo:pufferfish",
	});
}

export default Component;
