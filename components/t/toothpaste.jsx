import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/ht_9qxfyp.css';
import '../../css/v/vhvk-abib.css';
import '../../css/o/odrgdeb2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ht_9qxfyp"/><rect class="vhvk-abib"/><path class="odrgdeb2c"/></g>`,
		"fallback": "nodo:toothpaste",
	});
}

export default Component;
