import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bknvfvbng.css';
import '../../css/q/qmjmvubhz.css';
import '../../css/u/uy0kjse2x.css';
import '../../css/q/qqnzrbber.css';
import '../../css/l/lgaambljx.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="bknvfvbng"/><path class="qmjmvubhz"/><path class="uy0kjse2x wm-shine"/><path class="qqnzrbber wm-k"/><path class="lgaambljx wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:projector",
	});
}

export default Component;
