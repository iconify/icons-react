import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jcfgndb5g.css';
import '../../css/y/ysnteib0u.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="jcfgndb5g"/><path class="ysnteib0u"/>`,
		"fallback": "selfhst:idno",
	});
}

export default Component;
