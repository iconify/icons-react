import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lo6ha43wc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lo6ha43wc"/>`,
		"fallback": "qingicon:brackets-round",
	});
}

export default Component;
