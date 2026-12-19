import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yhp4wpdml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yhp4wpdml"/>`,
		"fallback": "qingicon:circle-dot-arrow-up",
	});
}

export default Component;
