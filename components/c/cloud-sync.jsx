import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/skvq15bjf.css';
import '../../css/q/q6k6wnbfh.css';
import '../../css/r/rbausybps.css';
import '../../css/y/ysx9gtbdz.css';
import '../../css/g/gv7mlw2ge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="skvq15bjf"/><path class="q6k6wnbfh"/><path class="rbausybps"/><path class="ysx9gtbdz"/><path class="gv7mlw2ge"/></g>`,
		"fallback": "biskit:cloud-sync",
	});
}

export default Component;
