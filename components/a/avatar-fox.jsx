import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/f9bkr9b0d.css';
import '../../css/k/kn21p-bsc.css';
import '../../css/g/gix_pdnuz.css';
import '../../css/u/ux08l-2fl.css';
import '../../css/k/k_985tgns.css';
import '../../css/o/o8bxjhbvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="f9bkr9b0d"/><path class="kn21p-bsc"/><path class="gix_pdnuz wm-shine"/><path class="ux08l-2fl wm-k"/><path class="k_985tgns wm-a"/><path class="o8bxjhbvh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:avatar-fox",
	});
}

export default Component;
