import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fhse08b2z.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bk6u9pjor.css';
import '../../css/s/susk6j2ea.css';
import '../../css/y/yq3hc66mn.css';
import '../../css/w/we91f1bzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fhse08b2z secondary"/><g class="dt0cm9dhy primary"><path class="bk6u9pjor"/><path class="susk6j2ea"/><path class="yq3hc66mn"/><path class="we91f1bzw"/></g>`,
		"fallback": "iconaut:sun-snow-duo",
	});
}

export default Component;
