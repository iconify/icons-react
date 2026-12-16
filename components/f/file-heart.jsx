import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xxy4eau_a.css';
import '../../css/u/uujgzzyfl.css';
import '../../css/a/ac4jsv9pg.css';
import '../../css/r/rbodvccvx.css';
import '../../css/o/oj2gfdhyr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xxy4eau_a"/><path class="uujgzzyfl wm-shadow"/><path class="ac4jsv9pg"/><path class="rbodvccvx"/><path class="oj2gfdhyr"/></g>`,
		"fallback": "withicons-brutal:file-heart",
	});
}

export default Component;
