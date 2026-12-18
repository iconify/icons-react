import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lo6o1u9ru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lo6o1u9ru"/>`,
		"fallback": "nodo:trapezoid",
	});
}

export default Component;
