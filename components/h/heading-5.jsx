import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gmb9lq9-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gmb9lq9-f"/>`,
		"fallback": "qingicon:heading-5",
	});
}

export default Component;
