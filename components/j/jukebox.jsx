import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsk9uz8lw.css';
import '../../css/e/ery33ablr.css';
import '../../css/p/p3vlh0i5k.css';
import '../../css/b/b6_-ghbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vsk9uz8lw"/><path class="ery33ablr"/><circle class="p3vlh0i5k"/><circle class="b6_-ghbuj"/><line x1="9.5" x2="14.5" y1="15.5" y2="15.5"/><line x1="9.5" x2="14.5" y1="18" y2="18"/></g>`,
		"fallback": "nodo:jukebox",
	});
}

export default Component;
