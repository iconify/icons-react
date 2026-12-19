import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bmv9aebpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bmv9aebpi"/>`,
		"fallback": "qingicon:user-minus",
	});
}

export default Component;
