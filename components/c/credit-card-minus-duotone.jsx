import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zso5yhz7n.css';
import '../../css/i/iqagl5bfc.css';
import '../../css/v/vzs3zzbns.css';
import '../../css/o/ogms7d75c.css';
import '../../css/f/fqc6w8b5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zso5yhz7n"/><path class="iqagl5bfc"/><path class="vzs3zzbns"/><path class="ogms7d75c"/><path class="fqc6w8b5l"/></g>`,
		"fallback": "kineticons:credit-card-minus-duotone",
	});
}

export default Component;
