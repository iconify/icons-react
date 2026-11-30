import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l2-57ebpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l2-57ebpe"/>`,
		"fallback": "kubai-line:funnel",
	});
}

export default Component;
