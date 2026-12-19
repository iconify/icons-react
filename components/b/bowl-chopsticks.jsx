import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kv38s7bqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kv38s7bqe"/>`,
		"fallback": "qingicon:bowl-chopsticks",
	});
}

export default Component;
