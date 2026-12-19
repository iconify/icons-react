import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ij3mhdcrd.css';
import '../../css/o/o7lzgpb3c.css';
import '../../css/g/gxhlpnb4p.css';
import '../../css/m/msw4csbjg.css';
import '../../css/z/zpdcp1b4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ij3mhdcrd"/><path class="o7lzgpb3c"/></g><path class="gxhlpnb4p"/><path class="msw4csbjg"/><path class="zpdcp1b4a"/></g>`,
		"fallback": "fmicon:forbidden-2-duotone",
	});
}

export default Component;
