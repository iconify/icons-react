import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/i/i4xydol5b.css';
import '../../css/e/e--668byo.css';
import '../../css/f/fh7f98b3c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="i4xydol5b"/><path class="e--668byo"/><path class="fh7f98b3c"/></g>`,
		"fallback": "flag:gn-1x1",
	});
}

export default Component;
