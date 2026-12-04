import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kl6t9qqwz.css';
import '../../css/w/wgsxopbjs.css';
import '../../css/s/sb-ow4v-f.css';
import '../../css/i/if4a8lbhp.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="kl6t9qqwz"/><path class="wgsxopbjs"/><rect class="sb-ow4v-f"/><path class="if4a8lbhp"/>`,
		"fallback": "devicon:dapr",
	});
}

export default Component;
