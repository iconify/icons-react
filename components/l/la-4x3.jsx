import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dbwss0bxe.css';
import '../../css/a/aktxs40lt.css';
import '../../css/s/so6awobqx.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dbwss0bxe"/><path class="aktxs40lt"/><circle class="so6awobqx"/>`,
		"fallback": "flag:la-4x3",
	});
}

export default Component;
