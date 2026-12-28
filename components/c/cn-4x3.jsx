import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vhcyn02em.css';
import '../../css/b/bhun4bgzi.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vhcyn02em"/><path class="bhun4bgzi"/>`,
		"fallback": "flag:cn-4x3",
	});
}

export default Component;
