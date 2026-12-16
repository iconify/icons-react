import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/lhktn3brq.css';
import '../../css/x/x4gvs2bzs.css';
import '../../css/u/uf12nwbju.css';
import '../../css/x/x60sjrlox.css';
import '../../css/b/bwdlh-bla.css';
import '../../css/u/ugc2unbhh.css';
import '../../css/k/kxcrgerlq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="lhktn3brq"/><path class="x4gvs2bzs"/><path class="uf12nwbju"/><path class="wm-shine x60sjrlox"/><path class="bwdlh-bla wm-k"/><path class="ugc2unbhh wm-a"/><path class="kxcrgerlq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:avatar-monster-horns",
	});
}

export default Component;
