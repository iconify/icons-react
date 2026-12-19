import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xphgo-bsx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xphgo-bsx"/>`,
		"fallback": "qingicon:square-nested-bottom-left",
	});
}

export default Component;
