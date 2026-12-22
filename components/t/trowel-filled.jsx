import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/toqka51bx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="toqka51bx"/>`,
		"fallback": "lucide-extended:trowel-filled",
	});
}

export default Component;
