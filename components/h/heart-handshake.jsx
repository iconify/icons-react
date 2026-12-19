import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k83sy7dcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k83sy7dcv"/>`,
		"fallback": "qingicon:heart-handshake",
	});
}

export default Component;
