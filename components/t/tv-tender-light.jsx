import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z8m63yjul.css';
import '../../css/k/knl94t3wd.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z8m63yjul"/><path class="knl94t3wd"/>`,
		"fallback": "selfhst:tv-tender-light",
	});
}

export default Component;
