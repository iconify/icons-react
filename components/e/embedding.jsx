import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/swmkn4bxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="swmkn4bxi"/>`,
		"fallback": "qingicon:embedding",
	});
}

export default Component;
