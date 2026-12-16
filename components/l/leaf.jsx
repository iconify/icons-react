import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mv2ksxb6o.css';
import '../../css/k/kwm5msamb.css';
import '../../css/k/knf2rz6_c.css';
import '../../css/s/ssf6frfop.css';
import '../../css/t/tajgmr-xf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="mv2ksxb6o"/><path class="kwm5msamb wm-shine"/><path class="knf2rz6_c wm-k"/><path class="ssf6frfop wm-a"/><path class="tajgmr-xf wm-deco"/></g>`,
		"fallback": "withicons-kawaii:leaf",
	});
}

export default Component;
