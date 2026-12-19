import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uq4zvcndw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uq4zvcndw"/>`,
		"fallback": "qingicon:circle-dot-arrow-up-left",
	});
}

export default Component;
