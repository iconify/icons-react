import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/id0_ohrcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="id0_ohrcp"/>`,
		"fallback": "qingicon:circle-arrow-up-right",
	});
}

export default Component;
