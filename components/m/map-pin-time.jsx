import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vm6vtpb4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vm6vtpb4i"/>`,
		"fallback": "qingicon:map-pin-time",
	});
}

export default Component;
