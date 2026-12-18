import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';
import '../../css/e/ex5s_ohpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgi6rxzak"/><line x1="17" x2="17" y1="7.75" y2="3.5"/><path class="ex5s_ohpt"/></g>`,
		"fallback": "nodo:phone-merge",
	});
}

export default Component;
