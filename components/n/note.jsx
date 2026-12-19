import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mcw369eyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mcw369eyg"/>`,
		"fallback": "qingicon:note",
	});
}

export default Component;
