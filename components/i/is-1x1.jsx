import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v1kkhcbak.css';
import '../../css/y/y_mjx5bcr.css';
import '../../css/h/ht7xav-2j.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v1kkhcbak"/><path class="y_mjx5bcr"/><path class="ht7xav-2j"/>`,
		"fallback": "flag:is-1x1",
	});
}

export default Component;
