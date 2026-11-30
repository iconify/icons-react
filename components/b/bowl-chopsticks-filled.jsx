import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pu7mzmbge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="pu7mzmbge"/>`,
		"fallback": "lucide-extended:bowl-chopsticks-filled",
	});
}

export default Component;
