import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q-afonb4l.css';
import '../../css/n/nakvj-b_m.css';
import '../../css/c/covgrc7ct.css';
import '../../css/e/edj0wgf1r.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q-afonb4l"/><path class="nakvj-b_m"/><path class="covgrc7ct"/><path class="edj0wgf1r"/>`,
		"fallback": "flag:tl-1x1",
	});
}

export default Component;
