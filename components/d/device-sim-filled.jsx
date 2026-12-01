import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wdzkgwcnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wdzkgwcnp"/>`,
		"fallback": "tabler:device-sim-filled",
	});
}

export default Component;
