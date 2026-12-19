import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o9e_zzbki.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cc259hf5x.css';
import '../../css/l/lxptztjln.css';
import '../../css/o/o9yajcqzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o9e_zzbki secondary"/><g class="dt0cm9dhy primary"><path class="cc259hf5x"/><path class="lxptztjln"/><path class="o9yajcqzd"/></g>`,
		"fallback": "iconaut:stairs-up-duo",
	});
}

export default Component;
