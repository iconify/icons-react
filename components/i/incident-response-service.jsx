import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fv2m6x30b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fv2m6x30b"/>`,
		"fallback": "qingicon:incident-response-service",
	});
}

export default Component;
