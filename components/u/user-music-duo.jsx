import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x_h-t5b8i.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/areqnkuhm.css';
import '../../css/o/o4kh3bfty.css';
import '../../css/l/lq4-wsmiv.css';
import '../../css/w/wnnricbqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary x_h-t5b8i"/><g class="dt0cm9dhy primary"><path class="areqnkuhm"/><path class="o4kh3bfty"/><path class="lq4-wsmiv"/><path class="wnnricbqf"/></g>`,
		"fallback": "iconaut:user-music-duo",
	});
}

export default Component;
