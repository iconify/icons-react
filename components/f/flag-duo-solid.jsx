import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ow4i7ub4e.css';
import '../../css/c/cjut2_b3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ow4i7ub4e"/><path class="cjut2_b3i"/>`,
		"fallback": "pikaicons:flag-duo-solid",
	});
}

export default Component;
