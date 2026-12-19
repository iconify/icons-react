import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zj14kj5tq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zj14kj5tq"/>`,
		"fallback": "qingicon:use-auto-layout",
	});
}

export default Component;
