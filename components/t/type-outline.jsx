import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tjp53-bvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tjp53-bvw"/>`,
		"fallback": "kineticons:type-outline",
	});
}

export default Component;
