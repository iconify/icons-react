import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cpemz3bcy.css';
import '../../css/t/t8eu_i5ja.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cpemz3bcy"/><path class="t8eu_i5ja"/>`,
		"fallback": "selfhst:globus",
	});
}

export default Component;
