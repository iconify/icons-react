import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/owwq7pufv.css';
import '../../css/n/nk2j5jygn.css';
import '../../css/r/rhw4a5ith.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="owwq7pufv"/><path class="nk2j5jygn"/><path class="rhw4a5ith"/></g>`,
		"fallback": "kubai-line:charger",
	});
}

export default Component;
