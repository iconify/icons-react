import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gd1whlbrl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gd1whlbrl"/><line x1="4.5" x2="19.5" y1="20.5" y2="16.5"/><line x1="4.5" x2="19.5" y1="16.5" y2="20.5"/></g>`,
		"fallback": "nodo:campfire",
	});
}

export default Component;
