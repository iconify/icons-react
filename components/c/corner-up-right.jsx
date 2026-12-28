import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gmv06yb2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gmv06yb2h"/>`,
		"fallback": "kubai-line:corner-up-right",
	});
}

export default Component;
