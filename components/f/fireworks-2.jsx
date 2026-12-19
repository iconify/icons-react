import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yr_f6ltmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yr_f6ltmp"/>`,
		"fallback": "qingicon:fireworks-2",
	});
}

export default Component;
