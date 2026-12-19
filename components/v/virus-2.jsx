import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fqhcif07x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fqhcif07x"/>`,
		"fallback": "qingicon:virus-2",
	});
}

export default Component;
