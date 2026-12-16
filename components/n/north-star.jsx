import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nl_elacjj.css';
import '../../css/y/y2pitt7iq.css';
import '../../css/s/sx8leljzt.css';
import '../../css/w/w8bklccxc.css';
import '../../css/v/v-4o6sb2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="nl_elacjj"/><path class="y2pitt7iq"/><path class="sx8leljzt wm-k"/><path class="w8bklccxc wm-a"/><path class="v-4o6sb2b wm-deco"/></g>`,
		"fallback": "withicons-kawaii:north-star",
	});
}

export default Component;
