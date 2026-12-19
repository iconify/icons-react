import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oz6-4_bka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oz6-4_bka"/>`,
		"fallback": "qingicon:rectangle-back-slash",
	});
}

export default Component;
