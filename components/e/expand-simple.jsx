import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ivv6dac4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ivv6dac4v"/>`,
		"fallback": "qingicon:expand-simple",
	});
}

export default Component;
