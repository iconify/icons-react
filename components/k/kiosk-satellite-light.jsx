import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zh_eqkg2c.css';
import '../../css/l/lib832b4t.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zh_eqkg2c"/><path class="lib832b4t"/>`,
		"fallback": "selfhst:kiosk-satellite-light",
	});
}

export default Component;
