import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x0gx8_bno.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x0gx8_bno"/>`,
		"fallback": "meteor-icons:shield-xmark",
	});
}

export default Component;
