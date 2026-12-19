import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sh30oxb2p.css';
import '../../css/h/hx0mqtbov.css';
import '../../css/o/oqmfuhsbk.css';
import '../../css/k/kl-_-hb4f.css';
import '../../css/h/h37d214wf.css';
import '../../css/y/y0a4ax8ef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sh30oxb2p"/><path class="hx0mqtbov"/><path class="oqmfuhsbk"/><path class="kl-_-hb4f"/><path class="h37d214wf"/><path class="y0a4ax8ef"/></g>`,
		"fallback": "fmicon:brush-broken",
	});
}

export default Component;
