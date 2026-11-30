import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r2-g9jyst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r2-g9jyst"/>`,
		"fallback": "kineticons:gradio-logo-filled",
	});
}

export default Component;
