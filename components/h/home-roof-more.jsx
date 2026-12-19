import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/whp-bt3uk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="whp-bt3uk"/>`,
		"fallback": "qingicon:home-roof-more",
	});
}

export default Component;
