import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qgpm27b8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="qgpm27b8h"/>`,
		"fallback": "lucide-extended:square-list-filled",
	});
}

export default Component;
