import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fqr_9pbcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fqr_9pbcp"/>`,
		"fallback": "qingicon:circle-hash",
	});
}

export default Component;
