import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zt7kqx0dn.css';
import '../../css/o/o6hykmb1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zt7kqx0dn"/><line x1="10.25" x2="9" y1="11.5" y2="20.5"/><line x1="13.75" x2="15" y1="11.5" y2="20.5"/><path class="o6hykmb1s"/></g>`,
		"fallback": "nodo:farmland",
	});
}

export default Component;
