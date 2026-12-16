import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jcolrdl_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jcolrdl_j"/>`,
		"fallback": "meteor-icons:elephant",
	});
}

export default Component;
