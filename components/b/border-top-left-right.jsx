import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eiq0r4b1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eiq0r4b1m"/>`,
		"fallback": "qingicon:border-top-left-right",
	});
}

export default Component;
