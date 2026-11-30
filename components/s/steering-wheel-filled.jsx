import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ew_mxbbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ew_mxbbpo"/>`,
		"fallback": "lucide-extended:steering-wheel-filled",
	});
}

export default Component;
