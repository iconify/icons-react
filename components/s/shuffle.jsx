import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oy5f4bcso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oy5f4bcso"/>`,
		"fallback": "meteor-icons:shuffle",
	});
}

export default Component;
