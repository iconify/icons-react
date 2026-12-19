import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bpn1rn1qx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bpn1rn1qx"/>`,
		"fallback": "fmicon:quote-up-circle-bold",
	});
}

export default Component;
