import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dl-eyn1dy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dl-eyn1dy"/>`,
		"fallback": "qingicon:layout-3-blocks-plus",
	});
}

export default Component;
