import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nh0tz-wqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nh0tz-wqv"/>`,
		"fallback": "meteor-icons:alien",
	});
}

export default Component;
