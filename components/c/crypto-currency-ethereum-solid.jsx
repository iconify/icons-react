import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yusqf1ftf.css';
import '../../css/t/tlo_xsu-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yusqf1ftf"/><path class="tlo_xsu-a"/>`,
		"fallback": "pikaicons:crypto-currency-ethereum-solid",
	});
}

export default Component;
