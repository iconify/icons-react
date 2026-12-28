import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/si89s52dn.css';
import '../../css/c/cu6so-m6c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="si89s52dn"/><circle class="cu6so-m6c"/>`,
		"fallback": "flag:pw-1x1",
	});
}

export default Component;
