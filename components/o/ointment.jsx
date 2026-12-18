import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eakn3rbts.css';
import '../../css/s/ss3vkvbha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eakn3rbts"/><path class="ss3vkvbha"/></g>`,
		"fallback": "nodo:ointment",
	});
}

export default Component;
