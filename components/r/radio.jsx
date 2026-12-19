import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zv6pamd2e.css';
import '../../css/p/pkg1cwb8e.css';
import '../../css/e/epn01c6hl.css';
import '../../css/x/x62np5b7z.css';
import '../../css/h/hwk-0-b1l.css';
import '../../css/t/tznysobnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zv6pamd2e"/><path class="pkg1cwb8e"/><path class="epn01c6hl"/><path class="x62np5b7z"/><path class="hwk-0-b1l"/><path class="tznysobnt"/></g>`,
		"fallback": "fmicon:radio",
	});
}

export default Component;
