import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uko3ar4td.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="uko3ar4td"/>`,
		"fallback": "lucide-extended:golf-ball-filled",
	});
}

export default Component;
