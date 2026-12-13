import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yzldofblm.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ukvco0bxv.css';
import '../../css/w/w16eibb4g.css';
import '../../css/s/s8jr7wmid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary yzldofblm"/><g class="dt0cm9dhy primary"><path class="ukvco0bxv"/><path class="w16eibb4g"/><path class="s8jr7wmid"/></g>`,
		"fallback": "iconaut:kubernetes-duo",
	});
}

export default Component;
