import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g5xac0boh.css';
import '../../css/g/g3pzo9w9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="g5xac0boh"/><line x1="3" x2="14" y1="8.5" y2="8.5"/><path class="g3pzo9w9t"/><line x1="13" x2="13" y1="20" y2="16.5"/><line x1="16.5" x2="16.5" y1="20" y2="12.5"/><line x1="20" x2="20" y1="20" y2="9"/></g>`,
		"fallback": "nodo:roaming",
	});
}

export default Component;
