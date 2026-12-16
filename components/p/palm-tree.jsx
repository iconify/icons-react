import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/w0yfs4n6t.css';
import '../../css/y/ys_6z3nsh.css';
import '../../css/h/hny_8yb2t.css';
import '../../css/l/lt0dueb9m.css';
import '../../css/a/a8tb-816i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="w0yfs4n6t wm-shadow"/><path class="wm-shadow ys_6z3nsh"/><path class="hny_8yb2t"/><path class="lt0dueb9m"/><path class="a8tb-816i"/></g>`,
		"fallback": "withicons-brutal:palm-tree",
	});
}

export default Component;
