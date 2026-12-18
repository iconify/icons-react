import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/jg-dfnblb.css';
import '../../css/k/kl7b665nz.css';
import '../../css/w/wn06k4fhw.css';
import '../../css/r/rbww0i64k.css';
import '../../css/e/efqwdjb0c.css';
import '../../css/v/vds8lylzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="jg-dfnblb"/><path class="kl7b665nz"/><path class="wn06k4fhw"/><path class="rbww0i64k"/><path class="efqwdjb0c"/><path class="vds8lylzd"/></g>`,
		"fallback": "biskit:id-card",
	});
}

export default Component;
