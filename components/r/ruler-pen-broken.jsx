import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/b/b768h3b4f.css';
import '../../css/f/flqgzlfiu.css';
import '../../css/d/ddpxixe8e.css';
import '../../css/k/kdb2ko9-g.css';
import '../../css/x/xun_zkbtd.css';
import '../../css/o/ozdrnfnws.css';
import '../../css/x/xs1b5o44k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="b768h3b4f"/><path class="flqgzlfiu"/><path class="ddpxixe8e"/><path class="kdb2ko9-g"/><path class="xun_zkbtd"/><path class="ozdrnfnws"/><path class="xs1b5o44k"/></g>`,
		"fallback": "fmicon:ruler-pen-broken",
	});
}

export default Component;
