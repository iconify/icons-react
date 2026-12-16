import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zc3svkblt.css';
import '../../css/p/pig3jts7f.css';
import '../../css/i/i024qdbhw.css';
import '../../css/x/x0fgtgbwy.css';
import '../../css/a/arttb3bed.css';
import '../../css/g/gdt0f5sax.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow zc3svkblt"/><path class="pig3jts7f"/><path class="i024qdbhw"/><path class="x0fgtgbwy"/><path class="arttb3bed"/><path class="gdt0f5sax"/></g>`,
		"fallback": "withicons-retro:badge-plus",
	});
}

export default Component;
