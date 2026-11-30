import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/db9xr8b1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="db9xr8b1t"/>`,
		"fallback": "kineticons:nextflow-logo-filled",
	});
}

export default Component;
