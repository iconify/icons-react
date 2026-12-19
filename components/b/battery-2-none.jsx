import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/skfgplbdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="skfgplbdn"/>`,
		"fallback": "qingicon:battery-2-none",
	});
}

export default Component;
