import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/undzao_xq.css';
import '../../css/o/oxdh51bpv.css';
import '../../css/d/df9pzybzu.css';
import '../../css/u/uooj9_soa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="undzao_xq"/><path class="oxdh51bpv wm-shine"/><path class="df9pzybzu"/><path class="uooj9_soa wm-deco"/></g>`,
		"fallback": "withicons-kawaii:avatar-dino",
	});
}

export default Component;
