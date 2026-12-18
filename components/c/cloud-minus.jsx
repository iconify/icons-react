import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/s4iy8wb9p.css';
import '../../css/i/iqhbohbfd.css';
import '../../css/h/haezs7p7l.css';
import '../../css/r/re7oe9bft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="s4iy8wb9p"/><path class="iqhbohbfd"/><path class="haezs7p7l"/><path class="re7oe9bft"/></g>`,
		"fallback": "biskit:cloud-minus",
	});
}

export default Component;
