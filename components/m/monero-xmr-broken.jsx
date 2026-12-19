import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y8phtpenk.css';
import '../../css/v/vqdvrzbpf.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y8phtpenk"/><path class="vqdvrzbpf"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:monero-xmr-broken",
	});
}

export default Component;
