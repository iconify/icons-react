import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x7x-0ab3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="x7x-0ab3h"/>`,
		"fallback": "lucide-extended:smartphone-filled",
	});
}

export default Component;
