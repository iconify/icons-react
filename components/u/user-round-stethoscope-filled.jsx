import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nnio_lb-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nnio_lb-u"/>`,
		"fallback": "lucide-extended:user-round-stethoscope-filled",
	});
}

export default Component;
