import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lsf4b_bnt.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lsf4b_bnt"/>`,
		"fallback": "selfhst:jfrog-runtime-dark",
	});
}

export default Component;
