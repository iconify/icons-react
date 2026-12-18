import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uxtb3obkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uxtb3obkt"/>`,
		"fallback": "pikaicons:delete-dustbin-01",
	});
}

export default Component;
