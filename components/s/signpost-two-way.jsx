import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/shr-1qkfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="shr-1qkfx"/>`,
		"fallback": "qingicon:signpost-two-way",
	});
}

export default Component;
