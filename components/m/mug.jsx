import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dwu68zbrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dwu68zbrh"/>`,
		"fallback": "nodo:mug",
	});
}

export default Component;
