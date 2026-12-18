import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aby35nbob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aby35nbob"/>`,
		"fallback": "pikaicons:headphones-solid",
	});
}

export default Component;
