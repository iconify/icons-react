import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/flvyvbrzt.css';
import '../../css/x/xt90qii-u.css';
import '../../css/i/iznzri4nn.css';
import '../../css/b/bz_gadczn.css';
import '../../css/c/c7z6_gbot.css';
import '../../css/w/w1gmz5duk.css';
import '../../css/e/equk32bll.css';
import '../../css/p/pjeufv-ox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="flvyvbrzt"/><path class="xt90qii-u"/><path class="iznzri4nn"/><path class="bz_gadczn"/><path class="c7z6_gbot"/><path class="w1gmz5duk"/><path class="equk32bll"/><path class="pjeufv-ox"/></g>`,
		"fallback": "fmicon:music-playlist-broken",
	});
}

export default Component;
