import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xmzg1j3dc.css';
import '../../css/o/oqrcvpbly.css';
import '../../css/z/ziux8lrgt.css';
import '../../css/r/r3vvj2bul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xmzg1j3dc"/><path class="oqrcvpbly"/><path class="ziux8lrgt"/><path class="r3vvj2bul"/></g>`,
		"fallback": "kubai-line:bell-minus",
	});
}

export default Component;
