import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/voii_obio.css';
import '../../css/o/owio6qjcn.css';
import '../../css/p/phu59ildd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="voii_obio"/><rect class="owio6qjcn"/><line x1="9.5" x2="14.5" y1="14.5" y2="14.5"/><circle class="phu59ildd"/></g>`,
		"fallback": "nodo:intercom",
	});
}

export default Component;
