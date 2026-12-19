import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n49pt-b8p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n49pt-b8p"/>`,
		"fallback": "qingicon:distillation-2",
	});
}

export default Component;
