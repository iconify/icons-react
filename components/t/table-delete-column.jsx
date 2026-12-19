import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mekbvmbtc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mekbvmbtc"/>`,
		"fallback": "qingicon:table-delete-column",
	});
}

export default Component;
