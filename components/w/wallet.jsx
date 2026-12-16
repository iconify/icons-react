import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/adx4dibci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="adx4dibci"/>`,
		"fallback": "meteor-icons:wallet",
	});
}

export default Component;
