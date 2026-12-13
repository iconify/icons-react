import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dmk0q0j5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dmk0q0j5j"/>`,
		"fallback": "meteor-icons:messages",
	});
}

export default Component;
