import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mtunu7bcc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ad6lx3bwj.css';
import '../../css/a/a8w3p5b2i.css';
import '../../css/h/hf52j2cca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mtunu7bcc secondary"/><g class="dt0cm9dhy primary"><path class="ad6lx3bwj"/><path class="a8w3p5b2i"/><path class="hf52j2cca"/></g>`,
		"fallback": "iconaut:print-landscape-long-duo",
	});
}

export default Component;
