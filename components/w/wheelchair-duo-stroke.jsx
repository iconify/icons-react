import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ztajx6bkd.css';
import '../../css/c/c_nsg19tw.css';
import '../../css/t/t1qbhcb_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ztajx6bkd"/><path class="c_nsg19tw"/><path class="t1qbhcb_b"/>`,
		"fallback": "pikaicons:wheelchair-duo-stroke",
	});
}

export default Component;
