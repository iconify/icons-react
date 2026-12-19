import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gccmqrb_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gccmqrb_n"/>`,
		"fallback": "qingicon:shape-star-8-round-2",
	});
}

export default Component;
