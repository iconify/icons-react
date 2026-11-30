import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y4o_8fb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="y4o_8fb5q"/>`,
		"fallback": "lucide-extended:square-text-align-bottom-center-filled",
	});
}

export default Component;
