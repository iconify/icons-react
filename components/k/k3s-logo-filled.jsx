import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x37zz4bjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x37zz4bjw"/>`,
		"fallback": "kineticons:k3s-logo-filled",
	});
}

export default Component;
