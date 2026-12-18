import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxqx89l6a.css';
import '../../css/p/pj8-ov6sc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="4.5" y1="12" y2="12"/><line x1="10" x2="14" y1="12" y2="12"/><line x1="19.5" x2="21" y1="12" y2="12"/><rect class="hxqx89l6a"/><rect class="pj8-ov6sc"/></g>`,
		"fallback": "nodo:object-align-middle",
	});
}

export default Component;
