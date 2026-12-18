import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t53i2ubev.css';
import '../../css/m/m01pk7d-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t53i2ubev"/><path class="m01pk7d-o"/>`,
		"fallback": "pikaicons:sparkle-ai-01-duo-stroke",
	});
}

export default Component;
