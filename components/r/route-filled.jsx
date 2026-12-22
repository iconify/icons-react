import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-9mw3zvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z-9mw3zvb"/>`,
		"fallback": "lucide-extended:route-filled",
	});
}

export default Component;
