import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x4uw7s4xf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x4uw7s4xf"/>`,
		"fallback": "tabler:box-shapes",
	});
}

export default Component;
