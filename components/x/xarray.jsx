import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s7wtx0w4r.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s7wtx0w4r"/>`,
		"fallback": "devicon-plain:xarray",
	});
}

export default Component;
