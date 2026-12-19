import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pfw6ibcnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pfw6ibcnp"/>`,
		"fallback": "qingicon:server-user",
	});
}

export default Component;
