import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yndwh27jx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yndwh27jx"/>`,
		"fallback": "qingicon:bitcoin",
	});
}

export default Component;
