import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aszp5ybog.css';
import '../../css/m/m11579jzy.css';
import '../../css/o/o49jzbcjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aszp5ybog"/><path class="m11579jzy"/><path class="o49jzbcjj"/></g>`,
		"fallback": "iconaut:film-plus",
	});
}

export default Component;
