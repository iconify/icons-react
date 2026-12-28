import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yokg42lef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yokg42lef"/>`,
		"fallback": "lucide:bitcoin",
	});
}

export default Component;
