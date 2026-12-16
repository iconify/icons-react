import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t700l_v5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t700l_v5r"/>`,
		"fallback": "meteor-icons:phone-off",
	});
}

export default Component;
