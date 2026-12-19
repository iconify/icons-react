import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lx29ygbok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lx29ygbok"/>`,
		"fallback": "qingicon:droplet-pulse",
	});
}

export default Component;
