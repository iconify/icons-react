import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj1nrtnyi.css';
import '../../css/c/cnuovxbxi.css';
import '../../css/q/q6pb-z32j.css';
import '../../css/t/t330cabtp.css';
import '../../css/y/yqh890bbn.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fj1nrtnyi"/><path class="cnuovxbxi"/><path class="q6pb-z32j"/><path class="t330cabtp"/><path class="yqh890bbn"/><path class="nlfqqub6j"/></g>`,
		"fallback": "fmicon:wallet-add-broken",
	});
}

export default Component;
