import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ncu7qz6xl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ncu7qz6xl"/>`,
		"fallback": "lucide-extended:display-port-filled",
	});
}

export default Component;
