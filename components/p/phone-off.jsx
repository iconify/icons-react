import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/ved4uib3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ved4uib3a"/><line x1="20.5" x2="3.5" y1="3.5" y2="20.5"/></g>`,
		"fallback": "nodo:phone-off",
	});
}

export default Component;
