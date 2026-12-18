import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gd3q278nl.css';
import '../../css/b/bgxizfn5e.css';
import '../../css/p/p2optgsat.css';
import '../../css/t/tt2mbzb8o.css';
import '../../css/q/qrw9lab2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gd3q278nl"/><line x1="3" x2="21" y1="9" y2="9"/><circle class="bgxizfn5e"/><circle class="p2optgsat"/><circle class="tt2mbzb8o"/><path class="qrw9lab2r"/></g>`,
		"fallback": "nodo:online-store",
	});
}

export default Component;
