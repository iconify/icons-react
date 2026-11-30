import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gowkt6cll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gowkt6cll"/>`,
		"fallback": "kineticons:shape-unite",
	});
}

export default Component;
