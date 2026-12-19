import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qwm28icot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qwm28icot"/>`,
		"fallback": "qingicon:model-lightweighting-2",
	});
}

export default Component;
