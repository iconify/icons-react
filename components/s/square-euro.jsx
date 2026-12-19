import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oly64d57t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oly64d57t"/>`,
		"fallback": "qingicon:square-euro",
	});
}

export default Component;
