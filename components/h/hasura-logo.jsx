import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l8r1fun7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l8r1fun7v"/>`,
		"fallback": "kineticons:hasura-logo",
	});
}

export default Component;
