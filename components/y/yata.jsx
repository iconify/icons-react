import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ed6qy56ay.css';
import '../../css/b/buxh6gbcy.css';
import '../../css/q/qjj1w_3jf.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ed6qy56ay"/><path class="buxh6gbcy"/><path class="qjj1w_3jf"/>`,
		"fallback": "selfhst:yata",
	});
}

export default Component;
