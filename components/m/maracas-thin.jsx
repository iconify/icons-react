import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b6r5lgq_a.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b6r5lgq_a"/>`,
		"fallback": "pullo:maracas-thin",
	});
}

export default Component;
