import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/re_nl42ot.css';
import '../../css/n/nkdme90hv.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="re_nl42ot"/><path class="nkdme90hv"/>`,
		"fallback": "selfhst:run-ai-dark",
	});
}

export default Component;
