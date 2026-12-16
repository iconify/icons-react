import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/opeu9ilcz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="opeu9ilcz"/>`,
		"fallback": "meteor-icons:shield-exclamation",
	});
}

export default Component;
