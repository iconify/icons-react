import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wdj8nob-t.css';
import '../../css/i/i1789304b.css';
import '../../css/n/nusqvrbry.css';
import '../../css/n/nm9q_jbup.css';
import '../../css/n/n2craebwa.css';
import '../../css/k/kvbhkab5j.css';
import '../../css/t/tm4ad2x3r.css';
import '../../css/f/f7am4pbwv.css';
import '../../css/h/hd_4z6p4s.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wdj8nob-t"/><path class="i1789304b"/><path class="nusqvrbry"/><path class="nm9q_jbup"/><path class="n2craebwa"/><path class="kvbhkab5j"/><path class="tm4ad2x3r"/><path class="f7am4pbwv"/><path class="hd_4z6p4s"/>`,
		"fallback": "devicon:cilium-wordmark",
	});
}

export default Component;
