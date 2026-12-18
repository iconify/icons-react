import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/d/dpujpmb3k.css';
import '../../css/n/nub4pkb3h.css';
import '../../css/p/p1wnyz0zl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="dpujpmb3k"/><path class="nub4pkb3h"/></g><path class="p1wnyz0zl"/>`,
		"fallback": "pikaicons:refresh-contrast",
	});
}

export default Component;
