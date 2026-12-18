import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/npxk3k1qt.css';
import '../../css/u/umfl2z9nq.css';
import '../../css/f/fisxc5btv.css';
import '../../css/x/xwc_ckbjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="npxk3k1qt"/><circle class="umfl2z9nq"/><circle class="fisxc5btv"/><path class="xwc_ckbjp"/></g>`,
		"fallback": "nodo:face-retouch",
	});
}

export default Component;
