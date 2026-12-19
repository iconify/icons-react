import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dneq-xb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dneq-xb_g"/>`,
		"fallback": "qingicon:circle-arrow-in-up-left-s",
	});
}

export default Component;
