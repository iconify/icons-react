import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m518f8g-c.css';
import '../../css/s/s2ym6w18u.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m518f8g-c"/><path class="s2ym6w18u"/>`,
		"fallback": "selfhst:1337x",
	});
}

export default Component;
