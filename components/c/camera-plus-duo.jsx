import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a05hpsbmg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uin5ipbxu.css';
import '../../css/e/ea6uf6bbn.css';
import '../../css/a/aeuwsnb8d.css';
import '../../css/f/fivnmcbwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a05hpsbmg secondary"/><g class="dt0cm9dhy primary"><path class="uin5ipbxu"/><path class="ea6uf6bbn"/><path class="aeuwsnb8d"/><path class="fivnmcbwi"/></g>`,
		"fallback": "iconaut:camera-plus-duo",
	});
}

export default Component;
