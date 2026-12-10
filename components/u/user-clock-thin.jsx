import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q0o6zus_h.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q0o6zus_h"/>`,
		"fallback": "pullo:user-clock-thin",
	});
}

export default Component;
