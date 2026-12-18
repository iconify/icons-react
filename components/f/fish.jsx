import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l1us8zjxe.css';
import '../../css/v/vi53v1bez.css';
import '../../css/k/kedv5vgtu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l1us8zjxe"/><circle class="vi53v1bez"/><path class="kedv5vgtu"/></g>`,
		"fallback": "nodo:fish",
	});
}

export default Component;
