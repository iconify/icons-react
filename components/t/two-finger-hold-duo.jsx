import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n77imcc0i.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kjl5hubol.css';
import '../../css/b/bvtqpabxg.css';
import '../../css/w/w1i57ab-e.css';
import '../../css/w/wike0mqty.css';
import '../../css/b/bj0mlibzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n77imcc0i secondary"/><g class="dt0cm9dhy primary"><path class="kjl5hubol"/><path class="bvtqpabxg"/><path class="w1i57ab-e"/><path class="wike0mqty"/><path class="bj0mlibzo"/></g>`,
		"fallback": "iconaut:two-finger-hold-duo",
	});
}

export default Component;
