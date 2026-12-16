import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jb1cobc2c.css';
import '../../css/m/m7m5_dncg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jb1cobc2c"/><path class="m7m5_dncg"/>`,
		"fallback": "selfhst:gunkly",
	});
}

export default Component;
