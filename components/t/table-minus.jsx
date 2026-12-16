import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xvqoz8brt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xvqoz8brt"/>`,
		"fallback": "meteor-icons:table-minus",
	});
}

export default Component;
