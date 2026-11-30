import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sbn-xzs_i.css';
import '../../css/v/vzfryobmx.css';
import '../../css/g/gsfwp0b3h.css';
import '../../css/l/lhco68b0z.css';
import '../../css/y/y8z4jrboc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="sbn-xzs_i"/><path class="vzfryobmx"/><path class="gsfwp0b3h"/><path class="lhco68b0z"/><path class="y8z4jrboc"/></g>`,
		"fallback": "kubai-line:wind-snow",
	});
}

export default Component;
