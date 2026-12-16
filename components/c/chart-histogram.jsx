import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uwu3ykbmy.css';
import '../../css/q/qlk9d4b7s.css';
import '../../css/w/wjp71k39u.css';
import '../../css/v/v-jhrjisn.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="uwu3ykbmy"/><path class="qlk9d4b7s wm-shine"/><path class="wjp71k39u wm-k"/><path class="v-jhrjisn wm-a"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chart-histogram",
	});
}

export default Component;
