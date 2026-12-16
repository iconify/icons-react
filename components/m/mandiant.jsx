import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mjhx_yb_c.css';
import '../../css/z/z81nucj4v.css';
import '../../css/q/q43y6bbsh.css';
import '../../css/n/nx-r6rbug.css';
import '../../css/f/fe1zx_51w.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mjhx_yb_c"/><path class="z81nucj4v"/><path class="q43y6bbsh"/><path class="nx-r6rbug"/><path class="fe1zx_51w"/>`,
		"fallback": "gcp:mandiant",
	});
}

export default Component;
