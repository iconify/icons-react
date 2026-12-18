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
		"content": `<line x1="5" x2="19" y1="12" y2="12" class="hntgybcog"/>`,
		"fallback": "nodo:minus",
	});
}

export default Component;
