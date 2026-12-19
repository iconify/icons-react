import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m8vce_b6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m8vce_b6f"/>`,
		"fallback": "qingicon:map-pin-arrow-right",
	});
}

export default Component;
