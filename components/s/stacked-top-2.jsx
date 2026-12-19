import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tz1vi4cqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tz1vi4cqp"/>`,
		"fallback": "qingicon:stacked-top-2",
	});
}

export default Component;
