import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/q/qnjbh7bat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="qnjbh7bat"/><line x1="12" x2="12" y1="8" y2="9.75"/><line x1="12" x2="12" y1="16.75" y2="18.5"/></g>`,
		"fallback": "nodo:invoice",
	});
}

export default Component;
