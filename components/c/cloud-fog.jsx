import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzqmbcbqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rzqmbcbqf"/><line x1="3.5" x2="16" y1="17" y2="17"/><line x1="8" x2="20.5" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:cloud-fog",
	});
}

export default Component;
