import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e2gpg7l3j.css';
import '../../css/n/nvaus_bfa.css';
import '../../css/m/mikviwbjm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="e2gpg7l3j wm-k"/><path class="nvaus_bfa wm-a"/><path class="mikviwbjm wm-deco"/></g>`,
		"fallback": "withicons-kawaii:arrow-down-up",
	});
}

export default Component;
