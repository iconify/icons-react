import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/n6bpeyk6y.css';
import '../../css/v/vxvoy5b3n.css';
import '../../css/o/orcc3n9gi.css';
import '../../css/d/dm9erwber.css';
import '../../css/l/l66__849w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGnkl8hc2C" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="n6bpeyk6y"/></mask><g mask="url(#SVGnkl8hc2C)"><path class="vxvoy5b3n"/></g><path class="orcc3n9gi"/><path class="dm9erwber"/><path class="l66__849w"/></g>`,
		"fallback": "kineticons:mail-x-filled",
	});
}

export default Component;
