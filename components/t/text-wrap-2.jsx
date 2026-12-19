import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fk1ms9bww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fk1ms9bww"/>`,
		"fallback": "qingicon:text-wrap-2",
	});
}

export default Component;
