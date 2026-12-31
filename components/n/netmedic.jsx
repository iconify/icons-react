import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/izbtncb0t.css';
import '../../css/x/xp-_39bux.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="izbtncb0t"/><path class="xp-_39bux"/>`,
		"fallback": "selfhst:netmedic",
	});
}

export default Component;
