import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/asxa1kb_x.css';
import '../../css/n/nxdw5zbyo.css';
import '../../css/s/s2cxdbbzo.css';
import '../../css/s/sqtyqepnz.css';
import '../../css/b/bgmd7jbtb.css';
import '../../css/g/gsbobabtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="asxa1kb_x"/><path class="nxdw5zbyo"/><path class="s2cxdbbzo"/></g><path class="sqtyqepnz"/><path class="bgmd7jbtb"/><path class="gsbobabtv"/></g>`,
		"fallback": "fmicon:settings-duotone",
	});
}

export default Component;
