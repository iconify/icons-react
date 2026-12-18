import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgi6rxzak"/><line x1="15" x2="20" y1="4" y2="9"/><line x1="20" x2="15" y1="4" y2="9"/></g>`,
		"fallback": "nodo:phone-missed",
	});
}

export default Component;
