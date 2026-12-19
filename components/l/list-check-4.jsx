import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kpt2-buix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kpt2-buix"/>`,
		"fallback": "qingicon:list-check-4",
	});
}

export default Component;
