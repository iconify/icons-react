import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<line x1="7.5" x2="16.5" y1="3.5" y2="20.5" class="hntgybcog"/>`,
		"fallback": "nodo:backslash",
	});
}

export default Component;
