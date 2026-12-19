import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/suo_fvizp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="suo_fvizp"/>`,
		"fallback": "qingicon:droplet-waves",
	});
}

export default Component;
