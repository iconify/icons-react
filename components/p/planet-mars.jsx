import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gt1218axf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gt1218axf"/>`,
		"fallback": "esoteric:planet-mars",
	});
}

export default Component;
