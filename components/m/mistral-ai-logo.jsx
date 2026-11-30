import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oybgu1bgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oybgu1bgj"/>`,
		"fallback": "kineticons:mistral-ai-logo",
	});
}

export default Component;
