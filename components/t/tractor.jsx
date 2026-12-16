import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/ovxmokeql.css';
import '../../css/k/kt-t-h07z.css';
import '../../css/c/ctv00cr4b.css';
import '../../css/t/t9ider3im.css';
import '../../css/y/yldtdp5fx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ovxmokeql wm-shadow"/><path class="kt-t-h07z"/><path class="ctv00cr4b"/><path class="t9ider3im"/><path class="yldtdp5fx"/></g>`,
		"fallback": "withicons-retro:tractor",
	});
}

export default Component;
