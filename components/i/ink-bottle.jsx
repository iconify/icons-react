import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vb0owj15o.css';
import '../../css/v/v73pmwv2r.css';
import '../../css/g/gk4wdpb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="vb0owj15o"/><rect class="v73pmwv2r"/><path class="gk4wdpb6l"/></g>`,
		"fallback": "nodo:ink-bottle",
	});
}

export default Component;
