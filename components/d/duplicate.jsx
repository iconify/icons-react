import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qvkj6mb3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qvkj6mb3t"/>`,
		"fallback": "biskit:duplicate",
	});
}

export default Component;
