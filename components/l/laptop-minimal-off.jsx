import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lopyk6paw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lopyk6paw"/>`,
		"fallback": "lucide:laptop-minimal-off",
	});
}

export default Component;
