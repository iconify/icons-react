import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ufxt_-bba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ufxt_-bba"/>`,
		"fallback": "tabler:circuit-potentiometer",
	});
}

export default Component;
