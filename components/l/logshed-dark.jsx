import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wz5qu33sj.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wz5qu33sj"/>`,
		"fallback": "selfhst:logshed-dark",
	});
}

export default Component;
