import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yifbtub0f.css';
import '../../css/o/oq0i9kb6t.css';
import '../../css/g/gqoylrbxs.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yifbtub0f"/><path class="oq0i9kb6t"/><path class="gqoylrbxs"/>`,
		"fallback": "flag:ba-1x1",
	});
}

export default Component;
