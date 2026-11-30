import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/amfv9tbro.css';
import '../../css/s/sz7vdrb3d.css';
import '../../css/o/ooe58ebkx.css';
import '../../css/k/k_5hd5bcb.css';
import '../../css/k/k3v8ozbmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="amfv9tbro"/><path class="sz7vdrb3d"/><path class="amfv9tbro"/><path class="ooe58ebkx"/><path class="k_5hd5bcb"/><path class="k3v8ozbmm"/><path class="sz7vdrb3d"/></g>`,
		"fallback": "kineticons:globe-ban-duotone",
	});
}

export default Component;
