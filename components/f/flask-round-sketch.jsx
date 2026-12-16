import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pyh20gbdb.css';
import '../../css/s/si-xkyz5a.css';
import '../../css/o/of70-yq6u.css';
import '../../css/c/cj3da2b_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="pyh20gbdb"/><path class="si-xkyz5a wm-k"/><path class="of70-yq6u wm-k"/><path class="cj3da2b_c wm-a"/></g>`,
		"fallback": "withicons:flask-round-sketch",
	});
}

export default Component;
