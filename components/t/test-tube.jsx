import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx_sn-blk.css';
import '../../css/z/zpti6s6yd.css';
import '../../css/f/fk638obld.css';
import '../../css/z/zh8zxtfuc.css';
import '../../css/s/sdxagd7ag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vx_sn-blk"/><path class="zpti6s6yd"/><path class="fk638obld"/><path class="zh8zxtfuc"/><path class="sdxagd7ag"/></g>`,
		"fallback": "biskit:test-tube",
	});
}

export default Component;
