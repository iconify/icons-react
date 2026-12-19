import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tql93lj5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tql93lj5u"/>`,
		"fallback": "qingicon:texture-effect",
	});
}

export default Component;
