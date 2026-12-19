import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sxmcf5bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sxmcf5bnd"/>`,
		"fallback": "qingicon:lock-key",
	});
}

export default Component;
