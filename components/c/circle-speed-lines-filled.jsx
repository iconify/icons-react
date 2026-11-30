import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rfz9cjb4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rfz9cjb4s"/>`,
		"fallback": "lucide-extended:circle-speed-lines-filled",
	});
}

export default Component;
