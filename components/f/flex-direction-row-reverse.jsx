import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mtb47bcnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mtb47bcnh"/>`,
		"fallback": "qingicon:flex-direction-row-reverse",
	});
}

export default Component;
