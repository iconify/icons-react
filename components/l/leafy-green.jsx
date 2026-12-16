import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nn-2hnrhk.css';
import '../../css/o/o15beyboo.css';
import '../../css/p/pfg24xnwk.css';
import '../../css/w/wmqn72ylt.css';
import '../../css/f/f3a3mabzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="nn-2hnrhk"/><path class="o15beyboo wm-shine"/><path class="pfg24xnwk wm-k"/><path class="wm-a wmqn72ylt"/><path class="f3a3mabzp wm-deco"/></g>`,
		"fallback": "withicons-kawaii:leafy-green",
	});
}

export default Component;
