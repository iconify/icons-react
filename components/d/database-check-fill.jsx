import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tqn3h5bvg.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tqn3h5bvg"/>`,
		"fallback": "pullo:database-check-fill",
	});
}

export default Component;
