import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zh0l9k39d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zh0l9k39d"/>`,
		"fallback": "qingicon:person-hello",
	});
}

export default Component;
