import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/syqpd8brq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="syqpd8brq"/>`,
		"fallback": "pikaicons:crypto-currency-solana",
	});
}

export default Component;
