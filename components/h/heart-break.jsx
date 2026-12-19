import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mt7-xei-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mt7-xei-y"/>`,
		"fallback": "qingicon:heart-break",
	});
}

export default Component;
