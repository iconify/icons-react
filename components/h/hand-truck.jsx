import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a2h6d7bdn.css';
import '../../css/w/w4s1mvbpd.css';
import '../../css/r/rnx9a-xuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a2h6d7bdn"/><path class="w4s1mvbpd"/><circle class="rnx9a-xuu"/></g>`,
		"fallback": "nodo:hand-truck",
	});
}

export default Component;
