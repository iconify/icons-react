import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d4qw9908u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d4qw9908u"/><line x1="6" x2="19.75" y1="17" y2="17"/><line x1="6" x2="12.5" y1="7" y2="7"/></g>`,
		"fallback": "nodo:boot",
	});
}

export default Component;
