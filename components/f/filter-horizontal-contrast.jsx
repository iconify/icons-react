import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/b/b-kkkubei.css';
import '../../css/z/z7v6inbxt.css';
import '../../css/n/n-2g1to4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="b-kkkubei"/><path class="z7v6inbxt"/></g><path class="n-2g1to4h"/>`,
		"fallback": "pikaicons:filter-horizontal-contrast",
	});
}

export default Component;
