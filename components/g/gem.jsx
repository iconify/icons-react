import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uenju7b2t.css';
import '../../css/p/pd4nzrgpn.css';
import '../../css/z/z-ywax08j.css';
import '../../css/n/ngg673olr.css';
import '../../css/l/lisx4xbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="uenju7b2t"/><path class="pd4nzrgpn wm-shine"/><path class="wm-k z-ywax08j"/><path class="ngg673olr wm-a"/><path class="lisx4xbvx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:gem",
	});
}

export default Component;
