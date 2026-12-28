import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u8a0x7a5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u8a0x7a5o"/>`,
		"fallback": "lucide-extended:badge-off-filled",
	});
}

export default Component;
