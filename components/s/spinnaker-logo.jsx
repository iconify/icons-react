import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/obrap4-6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="obrap4-6p"/>`,
		"fallback": "kineticons:spinnaker-logo",
	});
}

export default Component;
