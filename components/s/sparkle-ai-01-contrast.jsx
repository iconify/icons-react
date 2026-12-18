import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/k/kbwist4_b.css';
import '../../css/x/xqf4rjbza.css';
import '../../css/d/dme9jgemx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="kbwist4_b"/><path class="xqf4rjbza"/></g><path class="dme9jgemx"/>`,
		"fallback": "pikaicons:sparkle-ai-01-contrast",
	});
}

export default Component;
