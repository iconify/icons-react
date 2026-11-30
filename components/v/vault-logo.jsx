import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xvl6_w0ik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xvl6_w0ik"/>`,
		"fallback": "kineticons:vault-logo",
	});
}

export default Component;
