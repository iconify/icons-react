import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qbqrkkbln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="qbqrkkbln"/>`,
		"fallback": "lucide-extended:smartphone-charging-filled",
	});
}

export default Component;
