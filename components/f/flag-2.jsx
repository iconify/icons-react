import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ygdi_jivf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ygdi_jivf"/>`,
		"fallback": "qingicon:flag-2",
	});
}

export default Component;
