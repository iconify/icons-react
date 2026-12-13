import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tpw9kacux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tpw9kacux"/>`,
		"fallback": "meteor-icons:ticket",
	});
}

export default Component;
