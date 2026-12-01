import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zydm44b9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zydm44b9b"/>`,
		"fallback": "tabler:bike-off",
	});
}

export default Component;
