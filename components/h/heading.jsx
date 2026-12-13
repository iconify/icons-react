import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lxp9k7bae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lxp9k7bae"/>`,
		"fallback": "meteor-icons:heading",
	});
}

export default Component;
