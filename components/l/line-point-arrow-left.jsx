import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g5-_tfk9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g5-_tfk9i"/>`,
		"fallback": "qingicon:line-point-arrow-left",
	});
}

export default Component;
