import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k99r81pde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k99r81pde"/>`,
		"fallback": "kineticons:dask-logo-filled",
	});
}

export default Component;
