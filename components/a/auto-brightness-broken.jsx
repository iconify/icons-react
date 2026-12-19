import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pwv-k2ufq.css';
import '../../css/q/q9qw_ks8f.css';
import '../../css/f/fh7dbf4kl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="pwv-k2ufq"/><path class="q9qw_ks8f"/><path class="fh7dbf4kl"/></g>`,
		"fallback": "fmicon:auto-brightness-broken",
	});
}

export default Component;
