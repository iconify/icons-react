import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wf4m3ccns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wf4m3ccns"/>`,
		"fallback": "kineticons:hackerearth-logo-filled",
	});
}

export default Component;
