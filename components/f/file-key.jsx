import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xxy4eau_a.css';
import '../../css/u/uujgzzyfl.css';
import '../../css/o/of0s-bbrt.css';
import '../../css/y/yrjnv7bvb.css';
import '../../css/w/w34dbk1pg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xxy4eau_a"/><path class="uujgzzyfl wm-shadow"/><path class="of0s-bbrt"/><path class="yrjnv7bvb"/><path class="w34dbk1pg"/></g>`,
		"fallback": "withicons-brutal:file-key",
	});
}

export default Component;
