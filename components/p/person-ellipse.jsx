import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y-jnxebfo.css';
import '../../css/j/jvca4k40x.css';
import '../../css/r/r28egxbtw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y-jnxebfo"/><path class="jvca4k40x"/><circle class="r28egxbtw"/></g>`,
		"fallback": "lucide:person-ellipse",
	});
}

export default Component;
