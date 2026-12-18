import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn-ak-b4t.css';
import '../../css/n/nldrosbfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xn-ak-b4t"/><path class="nldrosbfq"/>`,
		"fallback": "pikaicons:cloud-rain-contrast",
	});
}

export default Component;
