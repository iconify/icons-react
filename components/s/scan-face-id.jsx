import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m4_ramb2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m4_ramb2p"/>`,
		"fallback": "qingicon:scan-face-id",
	});
}

export default Component;
