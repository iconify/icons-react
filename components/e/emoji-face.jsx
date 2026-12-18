import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pr52f_b5y.css';
import '../../css/s/sxc2_gbew.css';
import '../../css/p/p1k054b7u.css';
import '../../css/t/tdh8_1jkg.css';
import '../../css/y/y-s_oob3n.css';
import '../../css/l/l0f5bbqog.css';
import '../../css/w/wqycrtbbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="pr52f_b5y"><path class="sxc2_gbew"/><path class="p1k054b7u"/><path class="tdh8_1jkg"/><path class="y-s_oob3n"/><path class="l0f5bbqog"/><path class="wqycrtbbv"/></g>`,
		"fallback": "biskit:emoji-face",
	});
}

export default Component;
