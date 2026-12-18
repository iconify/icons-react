import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k-z_oe9ml.css';
import '../../css/z/z_6rxid7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k-z_oe9ml"/><path class="z_6rxid7c"/>`,
		"fallback": "pikaicons:toggle-on-duo-stroke",
	});
}

export default Component;
