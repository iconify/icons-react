import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/kpp8j7b_s.css';
import '../../css/v/vnssvnhlg.css';
import '../../css/p/pdewdcium.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="kpp8j7b_s wm-k"/><path class="vnssvnhlg wm-a"/><path class="pdewdcium wm-s"/></g>`,
		"fallback": "withicons-bauhaus:shopping-cart-x",
	});
}

export default Component;
