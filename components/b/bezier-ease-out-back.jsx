import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fra0cjbhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fra0cjbhe"/>`,
		"fallback": "qingicon:bezier-ease-out-back",
	});
}

export default Component;
