import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kl68b0b6w.css';
import '../../css/a/akzqxxb0w.css';
import '../../css/l/ltth-xonc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kl68b0b6w"/><rect class="akzqxxb0w"/><path class="ltth-xonc"/></g>`,
		"fallback": "nodo:concierge-bell",
	});
}

export default Component;
