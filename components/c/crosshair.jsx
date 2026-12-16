import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/okuzz3tjw.css';
import '../../css/k/kkjdlbmqh.css';
import '../../css/x/x961-bcjm.css';
import '../../css/h/hpr_6k1zk.css';
import '../../css/y/ylgwx7pvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="okuzz3tjw"/><path class="kkjdlbmqh"/><path class="wm-shine x961-bcjm"/><path class="hpr_6k1zk wm-k"/><path class="wm-a ylgwx7pvj"/></g>`,
		"fallback": "withicons-kawaii:crosshair",
	});
}

export default Component;
