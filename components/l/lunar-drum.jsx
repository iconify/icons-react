import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zkn8wzkji.css';
import '../../css/z/z9c14cbpt.css';
import '../../css/m/mhq125bvj.css';
import '../../css/n/nib7j-b2p.css';
import '../../css/a/ap1n6di_b.css';
import '../../css/u/uw2_mtbzk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="zkn8wzkji"/><path class="wm-shine z9c14cbpt"/><path class="mhq125bvj wm-k"/><path class="nib7j-b2p wm-a"/><path class="ap1n6di_b wm-s"/><path class="uw2_mtbzk wm-deco"/></g>`,
		"fallback": "withicons-kawaii:lunar-drum",
	});
}

export default Component;
