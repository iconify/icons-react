import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/icst7lg_v.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="icst7lg_v"/>`,
		"fallback": "pinhead:bull-on-cattle-grid",
	});
}

export default Component;
