import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rwzjngtyq.css';
import '../../css/d/davv8thyj.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rwzjngtyq"/><path class="davv8thyj"/>`,
		"fallback": "flag:ca-1x1",
	});
}

export default Component;
