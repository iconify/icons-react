import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dy_o_cbhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dy_o_cbhl"/>`,
		"fallback": "qingicon:file-jpg",
	});
}

export default Component;
