import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yw-9r2b1k.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yw-9r2b1k"/>`,
		"fallback": "devicon:grav",
	});
}

export default Component;
