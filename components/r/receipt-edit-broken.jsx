import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mt3tde5sh.css';
import '../../css/l/l8__r9yza.css';
import '../../css/q/qu7s19y8e.css';
import '../../css/s/s5agj8b2k.css';
import '../../css/n/nuft6k_mb.css';
import '../../css/x/xc508bcwk.css';
import '../../css/x/x084klcfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mt3tde5sh"/><path class="l8__r9yza"/><path class="qu7s19y8e"/><path class="s5agj8b2k"/><path class="nuft6k_mb"/><path class="xc508bcwk"/><path class="x084klcfo"/></g>`,
		"fallback": "fmicon:receipt-edit-broken",
	});
}

export default Component;
