import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qwbq8j6lx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qwbq8j6lx"/>`,
		"fallback": "lucide-extended:eighth-notes-filled",
	});
}

export default Component;
