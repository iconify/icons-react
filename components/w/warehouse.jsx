import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c75925g7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c75925g7l"/>`,
		"fallback": "siunta:warehouse",
	});
}

export default Component;
