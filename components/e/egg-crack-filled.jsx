import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p2r6wxb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p2r6wxb8i"/>`,
		"fallback": "lucide-extended:egg-crack-filled",
	});
}

export default Component;
