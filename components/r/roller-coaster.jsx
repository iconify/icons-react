import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f1_xe-x4u.css';
import '../../css/w/wz_7dtb0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f1_xe-x4u"/><line x1="2.75" x2="21.25" y1="21" y2="21"/><line x1="5.25" x2="5.25" y1="13.29" y2="21"/><line x1="9.75" x2="9.75" y1="7" y2="21"/><line x1="14.25" x2="14.25" y1="12.36" y2="21"/><line x1="18.75" x2="18.75" y1="13.32" y2="21"/><rect class="wz_7dtb0m"/></g>`,
		"fallback": "nodo:roller-coaster",
	});
}

export default Component;
