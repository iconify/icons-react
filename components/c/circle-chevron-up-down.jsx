import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sagz813js.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sagz813js"/>`,
		"fallback": "qingicon:circle-chevron-up-down",
	});
}

export default Component;
