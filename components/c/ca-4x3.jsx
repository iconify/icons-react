import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mcv9-ibkg.css';
import '../../css/i/id927zb3e.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mcv9-ibkg"/><path class="id927zb3e"/>`,
		"fallback": "flag:ca-4x3",
	});
}

export default Component;
