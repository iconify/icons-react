import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yhz0kgb0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yhz0kgb0j"/>`,
		"fallback": "qingicon:font-size-down",
	});
}

export default Component;
