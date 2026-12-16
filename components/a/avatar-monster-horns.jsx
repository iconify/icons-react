import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/funitfb3s.css';
import '../../css/u/u236rkbrm.css';
import '../../css/i/ie2ip7b9v.css';
import '../../css/z/zna8qxkbo.css';
import '../../css/e/evju6ze6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="funitfb3s wm-shadow"/><path class="u236rkbrm wm-shadow"/><path class="ie2ip7b9v"/><path class="zna8qxkbo"/><path class="evju6ze6g"/></g>`,
		"fallback": "withicons-brutal:avatar-monster-horns",
	});
}

export default Component;
