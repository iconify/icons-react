import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vi1dsw9xw.css';
import '../../css/x/xkufqv5br.css';
import '../../css/w/wzih4gbcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="vi1dsw9xw"/><rect class="xkufqv5br"/><line x1="8" x2="11" y1="13" y2="13"/><line x1="19" x2="19" y1="8.75" y2="20.5"/><path class="wzih4gbcv"/><line x1="3.5" x2="8" y1="10" y2="10"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:refinery",
	});
}

export default Component;
