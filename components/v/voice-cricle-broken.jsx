import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k5eyk-vfr.css';
import '../../css/p/pp7fycp8z.css';
import '../../css/h/hw-gkc6jo.css';
import '../../css/m/mc9pcz4bn.css';
import '../../css/o/o84ti5b9w.css';
import '../../css/g/gtode7bty.css';
import '../../css/c/cj573-bpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k5eyk-vfr"/><path class="pp7fycp8z"/><path class="hw-gkc6jo"/><path class="mc9pcz4bn"/><path class="o84ti5b9w"/><path class="gtode7bty"/><path class="cj573-bpz"/></g>`,
		"fallback": "fmicon:voice-cricle-broken",
	});
}

export default Component;
