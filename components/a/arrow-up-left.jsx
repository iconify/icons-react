import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gj4j7xbkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gj4j7xbkv"/>`,
		"fallback": "meteor-icons:arrow-up-left",
	});
}

export default Component;
