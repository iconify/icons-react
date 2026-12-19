import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rpnn7sbys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rpnn7sbys"/>`,
		"fallback": "qingicon:circle-rotate-right",
	});
}

export default Component;
