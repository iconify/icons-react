import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gd9sr8bmp.css';
import '../../css/z/za1yt_bxk.css';
import '../../css/o/o9ijvmp1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gd9sr8bmp"/><path class="za1yt_bxk"/><rect class="o9ijvmp1q"/></g>`,
		"fallback": "nodo:hot-air-balloon",
	});
}

export default Component;
