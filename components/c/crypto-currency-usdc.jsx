import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ku5o7qupi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ku5o7qupi"/>`,
		"fallback": "pikaicons:crypto-currency-usdc",
	});
}

export default Component;
