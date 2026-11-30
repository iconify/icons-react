import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dc-tqjb8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="dc-tqjb8b"/>`,
		"fallback": "lucide-extended:square-text-align-bottom-right-filled",
	});
}

export default Component;
