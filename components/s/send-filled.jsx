import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wpo6krbzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wpo6krbzp"/>`,
		"fallback": "lucide-extended:send-filled",
	});
}

export default Component;
