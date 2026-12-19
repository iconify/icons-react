import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h2bh-11_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h2bh-11_v"/>`,
		"fallback": "qingicon:arrow-merge-down-round",
	});
}

export default Component;
