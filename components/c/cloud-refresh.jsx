import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t8wr8qtoq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t8wr8qtoq"/>`,
		"fallback": "qingicon:cloud-refresh",
	});
}

export default Component;
