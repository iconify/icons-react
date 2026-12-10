import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/awofk4bkm.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="awofk4bkm"/>`,
		"fallback": "pullo:drumsticks-thin",
	});
}

export default Component;
