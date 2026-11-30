import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jjxhe3bwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jjxhe3bwd"/>`,
		"fallback": "kineticons:deno-deploy-logo-filled",
	});
}

export default Component;
