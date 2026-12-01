import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uhar3lb7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uhar3lb7i"/>`,
		"fallback": "tabler:pentagon-number-8-filled",
	});
}

export default Component;
