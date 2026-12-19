import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pws3qpb-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pws3qpb-e"/>`,
		"fallback": "qingicon:overline",
	});
}

export default Component;
