import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ydd3fxbnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ydd3fxbnr"/>`,
		"fallback": "qingicon:model-lightweighting",
	});
}

export default Component;
