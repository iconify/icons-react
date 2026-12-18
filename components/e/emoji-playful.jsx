import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/b/boyqoobob.css';
import '../../css/r/rw5uad2vn.css';
import '../../css/x/xzjeznp4c.css';
import '../../css/g/gd59ohbxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="boyqoobob"/><path class="rw5uad2vn"/><path class="xzjeznp4c"/><path class="gd59ohbxx"/></g>`,
		"fallback": "biskit:emoji-playful",
	});
}

export default Component;
