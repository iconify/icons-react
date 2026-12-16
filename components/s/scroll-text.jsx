import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fbc8kwbwg.css';
import '../../css/y/yphsbabmx.css';
import '../../css/q/q7kxv62ha.css';
import '../../css/y/y1rawvw5e.css';
import '../../css/z/zif4qpbus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="fbc8kwbwg"/><path class="wm-shine yphsbabmx"/><path class="q7kxv62ha wm-k"/><path class="wm-a y1rawvw5e"/><path class="wm-deco zif4qpbus"/></g>`,
		"fallback": "withicons-kawaii:scroll-text",
	});
}

export default Component;
