import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/j/j_mawpt9q.css';
import '../../css/w/w54h-ux-b.css';
import '../../css/p/pws2ougve.css';
import '../../css/w/w4e-7nruw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="j_mawpt9q"/><path class="w54h-ux-b"/></g><path class="pws2ougve"/><path class="w4e-7nruw"/>`,
		"fallback": "pikaicons:apple-logo-contrast",
	});
}

export default Component;
