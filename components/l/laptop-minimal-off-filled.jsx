import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/heqhuubwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="heqhuubwo"/>`,
		"fallback": "lucide-extended:laptop-minimal-off-filled",
	});
}

export default Component;
