import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqp5zskzw.css';
import '../../css/p/pj57nkbqu.css';
import '../../css/h/hayjoji8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gqp5zskzw"/><path class="pj57nkbqu"/><path class="hayjoji8i"/></g>`,
		"fallback": "fmicon:repeate-music-bold",
	});
}

export default Component;
