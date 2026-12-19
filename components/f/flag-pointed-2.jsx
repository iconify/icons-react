import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/taiewew_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="taiewew_m"/>`,
		"fallback": "qingicon:flag-pointed-2",
	});
}

export default Component;
