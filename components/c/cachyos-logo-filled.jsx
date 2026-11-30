import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n2y9eg_qt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n2y9eg_qt"/>`,
		"fallback": "kineticons:cachyos-logo-filled",
	});
}

export default Component;
