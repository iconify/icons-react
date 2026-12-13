import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nsxu1u0ld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nsxu1u0ld"/>`,
		"fallback": "meteor-icons:rust",
	});
}

export default Component;
