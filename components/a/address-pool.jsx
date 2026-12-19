import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pia3lbbhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pia3lbbhr"/>`,
		"fallback": "qingicon:address-pool",
	});
}

export default Component;
