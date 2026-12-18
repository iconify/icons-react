import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/u/urcel6bca.css';
import '../../css/z/zhfa24-yc.css';
import '../../css/b/bjvb6n2no.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="urcel6bca"/><path class="zhfa24-yc"/></g><path class="bjvb6n2no"/>`,
		"fallback": "pikaicons:user-plus-contrast",
	});
}

export default Component;
