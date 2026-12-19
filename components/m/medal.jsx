import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/he11rlcpn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="he11rlcpn"/>`,
		"fallback": "qingicon:medal",
	});
}

export default Component;
