import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gdds4ib1i.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gdds4ib1i"/>`,
		"fallback": "devicon:grav-wordmark",
	});
}

export default Component;
