import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l-pk9ybch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l-pk9ybch"/>`,
		"fallback": "meteor-icons:wallet",
	});
}

export default Component;
