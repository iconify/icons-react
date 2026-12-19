import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vhdp23bvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vhdp23bvn"/>`,
		"fallback": "qingicon:loader-7",
	});
}

export default Component;
