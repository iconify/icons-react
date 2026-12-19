import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hk8mpbf7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hk8mpbf7g"/>`,
		"fallback": "qingicon:bell-2-ringing",
	});
}

export default Component;
