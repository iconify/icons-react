import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jm1kdjmor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jm1kdjmor"/>`,
		"fallback": "kineticons:mistral-ai-logo-filled",
	});
}

export default Component;
