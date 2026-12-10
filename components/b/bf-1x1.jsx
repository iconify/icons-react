import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qickogbqv.css';
import '../../css/i/ikmwn4gpm.css';
import '../../css/s/sr5dnq4se.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qickogbqv"/><path class="ikmwn4gpm"/></g><path class="sr5dnq4se"/>`,
		"fallback": "flag:bf-1x1",
	});
}

export default Component;
