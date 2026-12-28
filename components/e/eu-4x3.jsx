import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rv8_5g1qm.css';
import '../../css/s/s0n2a-kad.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rv8_5g1qm"/><path class="s0n2a-kad"/>`,
		"fallback": "flag:eu-4x3",
	});
}

export default Component;
