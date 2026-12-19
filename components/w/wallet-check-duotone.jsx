import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dmz5b9sja.css';
import '../../css/c/cnuovxbxi.css';
import '../../css/d/d5woasbxd.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/k/ky6ylk0ie.css';
import '../../css/r/rsa9-d14r.css';
import '../../css/b/bbng55bid.css';
import '../../css/c/cy80i2b8d.css';
import '../../css/c/cbwbj-h1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dmz5b9sja"/><path class="cnuovxbxi"/><path class="d5woasbxd"/><path class="nlfqqub6j"/></g><path class="ky6ylk0ie"/><path class="rsa9-d14r"/><path class="bbng55bid"/><path class="cy80i2b8d"/><path class="cbwbj-h1s"/></g>`,
		"fallback": "fmicon:wallet-check-duotone",
	});
}

export default Component;
