import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nxyzy6kgh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="nxyzy6kgh"/>`,
		"fallback": "lucide-extended:mountain-snow-filled",
	});
}

export default Component;
