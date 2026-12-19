import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hpdi6x9ep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hpdi6x9ep"/>`,
		"fallback": "qingicon:chevron-line-left",
	});
}

export default Component;
