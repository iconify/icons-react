import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezqvk3veo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ezqvk3veo"/>`,
		"fallback": "kineticons:openbao-logo-filled",
	});
}

export default Component;
