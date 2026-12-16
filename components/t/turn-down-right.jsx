import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t94u3balv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t94u3balv"/>`,
		"fallback": "meteor-icons:turn-down-right",
	});
}

export default Component;
