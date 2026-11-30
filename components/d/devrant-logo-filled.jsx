import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sr_7q-wzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sr_7q-wzf"/>`,
		"fallback": "kineticons:devrant-logo-filled",
	});
}

export default Component;
