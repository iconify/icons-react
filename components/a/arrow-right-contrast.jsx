import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ac91vrbah.css';
import '../../css/q/q0ydvd00a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ac91vrbah"/><path class="q0ydvd00a"/>`,
		"fallback": "pikaicons:arrow-right-contrast",
	});
}

export default Component;
