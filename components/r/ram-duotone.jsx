import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/n8-9a1nxv.css';
import '../../css/n/njepqe4qr.css';
import '../../css/s/s06rdfphz.css';
import '../../css/z/zr9zcmx3x.css';
import '../../css/c/czxttmbov.css';
import '../../css/q/qbsatyp0k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="n8-9a1nxv"/><path class="njepqe4qr"/><path class="s06rdfphz"/></g><path class="zr9zcmx3x"/><path class="czxttmbov"/><path class="qbsatyp0k"/></g>`,
		"fallback": "fmicon:ram-duotone",
	});
}

export default Component;
