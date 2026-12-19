import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g56tfebny.css';
import '../../css/n/nse2gjbxc.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/z/zgwsazbxd.css';
import '../../css/f/fv2zznbku.css';
import '../../css/c/cbwbj-h1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g56tfebny"/><path class="nse2gjbxc"/><path class="nlfqqub6j"/></g><path class="zgwsazbxd"/><path class="fv2zznbku"/><path class="cbwbj-h1s"/></g>`,
		"fallback": "fmicon:wallet-duotone",
	});
}

export default Component;
