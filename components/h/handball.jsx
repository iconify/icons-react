import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e6ivub-rn.css';
import '../../css/w/wttmspb3o.css';
import '../../css/q/qnfjf7ato.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="e6ivub-rn"/><path class="wttmspb3o"/><circle class="qnfjf7ato"/></g>`,
		"fallback": "nodo:handball",
	});
}

export default Component;
