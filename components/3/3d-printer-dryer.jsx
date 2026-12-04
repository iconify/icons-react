import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w-g-_pbvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w-g-_pbvt"/>`,
		"fallback": "cbi:3d-printer-dryer",
	});
}

export default Component;
