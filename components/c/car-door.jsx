import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ahbe9zb_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ahbe9zb_h"/>`,
		"fallback": "qingicon:car-door",
	});
}

export default Component;
