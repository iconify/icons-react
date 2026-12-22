import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v4obxdbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v4obxdbjk"/>`,
		"fallback": "lucide-extended:navigation-vertical-off-filled",
	});
}

export default Component;
