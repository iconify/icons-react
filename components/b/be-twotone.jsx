import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/p/pw_de1b7i.css';
import '../../css/a/amz3b78zm.css';
import '../../css/d/dgs6n3beq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="pw_de1b7i"/><path class="amz3b78zm"/><path class="dgs6n3beq"/></g>`,
		"fallback": "fmicon:be-twotone",
	});
}

export default Component;
