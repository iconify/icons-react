import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ih_isfb8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ih_isfb8w"/>`,
		"fallback": "lucide-extended:hands-folded-filled",
	});
}

export default Component;
