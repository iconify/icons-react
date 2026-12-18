import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/btua857bl.css';
import '../../css/g/g38jmdb2i.css';
import '../../css/z/z9yz8zbqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="btua857bl"/><circle class="g38jmdb2i"/><path class="z9yz8zbqp"/></g>`,
		"fallback": "nodo:route-check",
	});
}

export default Component;
