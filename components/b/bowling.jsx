import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o1jatu8nv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o1jatu8nv"/>`,
		"fallback": "lucide:bowling",
	});
}

export default Component;
