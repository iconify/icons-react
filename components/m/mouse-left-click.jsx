import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccp4pccix.css';
import '../../css/f/faf22nbyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ccp4pccix"/><circle class="faf22nbyn"/></g>`,
		"fallback": "nodo:mouse-left-click",
	});
}

export default Component;
