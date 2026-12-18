import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ewgoc1roz.css';
import '../../css/m/motu5gz9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ewgoc1roz"/><path class="motu5gz9d"/>`,
		"fallback": "pikaicons:crypto-currency-usdc-duo-stroke",
	});
}

export default Component;
