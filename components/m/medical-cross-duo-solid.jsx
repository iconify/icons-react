import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xaq3h3gkh.css';
import '../../css/h/hfwh-jnpg.css';
import '../../css/e/efgx3_bjt.css';
import '../../css/g/g8_g-ct9f.css';
import '../../css/h/h5-x6i2sc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xaq3h3gkh"/><path class="hfwh-jnpg"/><path class="efgx3_bjt"/><path class="g8_g-ct9f"/><path class="h5-x6i2sc"/>`,
		"fallback": "pikaicons:medical-cross-duo-solid",
	});
}

export default Component;
