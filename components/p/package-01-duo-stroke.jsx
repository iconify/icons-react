import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b368kcbks.css';
import '../../css/v/v-4ig6aev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b368kcbks"/><path class="v-4ig6aev"/>`,
		"fallback": "pikaicons:package-01-duo-stroke",
	});
}

export default Component;
