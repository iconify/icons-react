import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kjmmp5e5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="kjmmp5e5y"/>`,
		"fallback": "lucide-extended:house-crack-ground-filled",
	});
}

export default Component;
