import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ld0u3ybja.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ld0u3ybja"/>`,
		"fallback": "devicon:developmentcontainers",
	});
}

export default Component;
