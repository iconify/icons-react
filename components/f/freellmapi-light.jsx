import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l3p_x4b3s.css';
import '../../css/v/vl_ixubzq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l3p_x4b3s"/><path class="vl_ixubzq"/>`,
		"fallback": "selfhst:freellmapi-light",
	});
}

export default Component;
