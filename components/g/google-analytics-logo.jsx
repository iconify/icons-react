import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vf9fedcru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vf9fedcru"/>`,
		"fallback": "kineticons:google-analytics-logo",
	});
}

export default Component;
