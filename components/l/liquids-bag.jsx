import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y6jwc5k5u.css';
import '../../css/s/sahkbxbnz.css';
import '../../css/x/xddmnlbae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y6jwc5k5u"/><line x1="3" x2="21" y1="7.5" y2="7.5"/><rect class="sahkbxbnz"/><line x1="8.25" x2="8.25" y1="10.75" y2="13"/><rect class="xddmnlbae"/><line x1="15.75" x2="15.75" y1="10" y2="12"/></g>`,
		"fallback": "nodo:liquids-bag",
	});
}

export default Component;
