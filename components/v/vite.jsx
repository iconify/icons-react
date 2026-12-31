import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5zitm2qx.css';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l5zitm2qx"/>`,
		"fallback": "material-icon-theme:vite",
	});
}

export default Component;
