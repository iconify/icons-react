import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/it4siib8w.css';
import '../../css/i/ip7v6mb0l.css';
import '../../css/k/ku2_eacwo.css';
import '../../css/e/e6ph2db_c.css';
import '../../css/q/q01b2w-6k.css';
import '../../css/n/nn7ffubcn.css';
import '../../css/e/e5adg8b5k.css';
import '../../css/h/hct9koyqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="it4siib8w"/><path class="ip7v6mb0l"/><path class="ku2_eacwo"/><path class="e6ph2db_c"/><path class="q01b2w-6k"/><path class="nn7ffubcn"/><path class="e5adg8b5k"/><path class="hct9koyqy"/></g>`,
		"fallback": "fmicon:calculator-broken",
	});
}

export default Component;
