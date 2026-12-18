import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f3lpqaclw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="20.5" y2="19.5"/><line x1="12" x2="12" y1="15" y2="13.5"/><line x1="12" x2="12" y1="9" y2="4"/><path class="f3lpqaclw"/></g>`,
		"fallback": "nodo:arrow-dashed-up",
	});
}

export default Component;
