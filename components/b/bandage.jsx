import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/h/hic790blj.css';
import '../../css/d/dvr7yhmuq.css';
import '../../css/v/vm549g9fc.css';
import '../../css/v/vhq9qbb4i.css';
import '../../css/t/t_o989byd.css';
import '../../css/v/vl1732baq.css';
import '../../css/v/vp69stuoy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="hic790blj"/><path class="dvr7yhmuq"/><path class="vm549g9fc"/><path class="vhq9qbb4i"/><path class="t_o989byd"/><path class="vl1732baq"/><path class="vp69stuoy"/></g>`,
		"fallback": "biskit:bandage",
	});
}

export default Component;
