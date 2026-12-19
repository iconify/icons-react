import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fmfd218rr.css';
import '../../css/q/qoap6gb7w.css';
import '../../css/b/bbzav5zvq.css';
import '../../css/s/s8n87w5ej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fmfd218rr"/><path class="qoap6gb7w"/></g><path class="bbzav5zvq"/><path class="s8n87w5ej"/></g>`,
		"fallback": "fmicon:forward-duotone",
	});
}

export default Component;
