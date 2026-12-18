import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m44-zibdy.css';
import '../../css/o/omd2f5_kl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m44-zibdy"/><path class="omd2f5_kl"/><line x1="4.25" x2="4.25" y1="6" y2="11.5"/></g>`,
		"fallback": "nodo:sandal",
	});
}

export default Component;
