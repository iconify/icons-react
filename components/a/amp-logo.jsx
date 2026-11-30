import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g4n-ubb_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g4n-ubb_a"/>`,
		"fallback": "kineticons:amp-logo",
	});
}

export default Component;
