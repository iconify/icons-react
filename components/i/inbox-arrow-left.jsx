import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kaetilb8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kaetilb8o"/>`,
		"fallback": "qingicon:inbox-arrow-left",
	});
}

export default Component;
