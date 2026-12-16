import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/v3pj_dbpr.css';
import '../../css/k/kg41cabng.css';
import '../../css/w/wzf7_hbye.css';
import '../../css/a/ap9c74bth.css';
import '../../css/t/t9mrukbpn.css';
import '../../css/g/g4jl-u_xd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="v3pj_dbpr wm-shadow"/><path class="kg41cabng"/><path class="wzf7_hbye"/><path class="ap9c74bth"/><path class="t9mrukbpn wm-shine"/><path class="g4jl-u_xd wm-deco"/></g>`,
		"fallback": "withicons-sticker:wallet-minimal",
	});
}

export default Component;
