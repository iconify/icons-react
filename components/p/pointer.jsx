import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ywet-0hsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ywet-0hsv"/>`,
		"fallback": "meteor-icons:pointer",
	});
}

export default Component;
