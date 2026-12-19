import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/njjdvjfth.css';
import '../../css/f/fcryw8b-k.css';
import '../../css/p/paa_c5b4i.css';
import '../../css/b/bakqxeb6a.css';
import '../../css/r/r4_w-ubqk.css';
import '../../css/q/qlaa-6ztu.css';
import '../../css/n/nfm13db8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="njjdvjfth"/><path class="fcryw8b-k"/><path class="paa_c5b4i"/><path class="bakqxeb6a"/><path class="r4_w-ubqk"/><path class="qlaa-6ztu"/><path class="nfm13db8z"/></g>`,
		"fallback": "fmicon:card-add-broken",
	});
}

export default Component;
