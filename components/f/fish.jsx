import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tm951f3mw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tm951f3mw"/>`,
		"fallback": "meteor-icons:fish",
	});
}

export default Component;
