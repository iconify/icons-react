import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i82qi3b8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i82qi3b8w"/>`,
		"fallback": "qingicon:cloud-3",
	});
}

export default Component;
