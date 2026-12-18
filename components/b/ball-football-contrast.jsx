import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wox5qwzdp.css';
import '../../css/k/k8i-txbqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wox5qwzdp"/><path class="k8i-txbqo"/>`,
		"fallback": "pikaicons:ball-football-contrast",
	});
}

export default Component;
