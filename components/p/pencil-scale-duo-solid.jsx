import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/o/o7vx4zbia.css';
import '../../css/z/zncb-tbqk.css';
import '../../css/k/kjew5knkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="o7vx4zbia"/><path class="zncb-tbqk"/></g><path class="kjew5knkp"/>`,
		"fallback": "pikaicons:pencil-scale-duo-solid",
	});
}

export default Component;
