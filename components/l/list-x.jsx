import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/q/qglsdwbfm.css';
import '../../css/v/vasg4w-gm.css';
import '../../css/t/twzqi_bfd.css';
import '../../css/k/k5t1os-zc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zpqeanbke"/><path class="qglsdwbfm"/><path class="vasg4w-gm"/><path class="twzqi_bfd"/><path class="k5t1os-zc"/></g>`,
		"fallback": "kineticons:list-x",
	});
}

export default Component;
