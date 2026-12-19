import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sdiqwlbrr.css';
import '../../css/s/s7jua8bsm.css';
import '../../css/t/tfwuovaqq.css';
import '../../css/q/q90hhj1yq.css';
import '../../css/p/pcfo8ubpk.css';
import '../../css/r/rxkx_g6tr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sdiqwlbrr"/><path class="s7jua8bsm"/><path class="tfwuovaqq"/><path class="q90hhj1yq"/><path class="pcfo8ubpk"/><path class="rxkx_g6tr"/></g>`,
		"fallback": "fmicon:hashtag-programing-broken",
	});
}

export default Component;
