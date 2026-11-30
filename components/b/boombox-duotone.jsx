import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x4hpl5biy.css';
import '../../css/i/iazormbnr.css';
import '../../css/g/gj2l4zb9l.css';
import '../../css/e/eg_dljfrc.css';
import '../../css/p/pxj9zg10w.css';
import '../../css/g/gvblvgota.css';
import '../../css/m/mfb5kab3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x4hpl5biy"/><path class="iazormbnr"/><path class="gj2l4zb9l"/><path class="eg_dljfrc"/><path class="pxj9zg10w"/><path class="x4hpl5biy"/><path class="gvblvgota"/><path class="mfb5kab3r"/></g>`,
		"fallback": "kineticons:boombox-duotone",
	});
}

export default Component;
