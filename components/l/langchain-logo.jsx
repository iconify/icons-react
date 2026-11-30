import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n5qv9x27u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n5qv9x27u"/>`,
		"fallback": "kineticons:langchain-logo",
	});
}

export default Component;
