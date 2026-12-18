import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zwgm56dgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zwgm56dgp"/>`,
		"fallback": "nodo:volume-limit",
	});
}

export default Component;
