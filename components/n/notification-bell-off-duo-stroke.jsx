import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gwb30ibds.css';
import '../../css/l/lfyeutbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gwb30ibds"/><path class="lfyeutbtp"/>`,
		"fallback": "pikaicons:notification-bell-off-duo-stroke",
	});
}

export default Component;
