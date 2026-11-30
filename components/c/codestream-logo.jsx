import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nff9qcc1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nff9qcc1u"/>`,
		"fallback": "kineticons:codestream-logo",
	});
}

export default Component;
