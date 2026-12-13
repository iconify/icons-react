import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ifjlh73xl.css';
import '../../css/f/f2_f73b0x.css';
import '../../css/l/labt_7zmo.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ifjlh73xl"/><path class="f2_f73b0x"/><path class="labt_7zmo"/>`,
		"fallback": "devicon:svg-wordmark",
	});
}

export default Component;
