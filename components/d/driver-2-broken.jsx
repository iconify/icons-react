import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/djb5rp4nl.css';
import '../../css/s/s-o7llz6t.css';
import '../../css/x/x5ky0tbaq.css';
import '../../css/l/lxru8u9bb.css';
import '../../css/l/ls50n0b3j.css';
import '../../css/s/spnf7flxz.css';
import '../../css/g/gufd9cfwa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="djb5rp4nl"/><path class="s-o7llz6t"/><path class="x5ky0tbaq"/><path class="lxru8u9bb"/><path class="ls50n0b3j"/><path class="spnf7flxz"/><path class="gufd9cfwa"/></g>`,
		"fallback": "fmicon:driver-2-broken",
	});
}

export default Component;
