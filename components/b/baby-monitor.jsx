import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y96tbgjfn.css';
import '../../css/g/gf_a2-hbq.css';
import '../../css/w/wwhsvn6bz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y96tbgjfn"/><path class="gf_a2-hbq"/><circle class="wwhsvn6bz"/><line x1="12" x2="12" y1="16.75" y2="20.5"/><line x1="8.5" x2="15.5" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:baby-monitor",
	});
}

export default Component;
