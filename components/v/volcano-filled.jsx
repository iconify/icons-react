import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/om4lerbvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="om4lerbvv"/>`,
		"fallback": "lucide-extended:volcano-filled",
	});
}

export default Component;
