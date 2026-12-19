import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zg5sog8ea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zg5sog8ea"/>`,
		"fallback": "qingicon:painting",
	});
}

export default Component;
