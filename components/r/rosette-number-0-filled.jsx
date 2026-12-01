import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mu3fiw4im.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mu3fiw4im"/>`,
		"fallback": "tabler:rosette-number-0-filled",
	});
}

export default Component;
