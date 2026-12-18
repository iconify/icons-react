import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/ps8rwsbaz.css';
import '../../css/s/scjet0b7u.css';
import '../../css/k/k228ikbcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ps8rwsbaz"/><path class="scjet0b7u"/><path class="k228ikbcn"/>`,
		"fallback": "pikaicons:layout-grid-stack-up",
	});
}

export default Component;
