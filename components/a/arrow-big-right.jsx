import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z82v4p0jc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z82v4p0jc"/>`,
		"fallback": "kubai-line:arrow-big-right",
	});
}

export default Component;
