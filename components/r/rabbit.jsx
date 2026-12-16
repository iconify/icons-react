import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/ki-wvxb6o.css';
import '../../css/p/pb0-a3bio.css';
import '../../css/m/m23fntv-u.css';
import '../../css/p/ppwgq9bya.css';
import '../../css/h/h9hqozbfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ki-wvxb6o"/><path class="pb0-a3bio wm-shine"/><path class="m23fntv-u wm-k"/><path class="ppwgq9bya wm-a"/><path class="h9hqozbfx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:rabbit",
	});
}

export default Component;
