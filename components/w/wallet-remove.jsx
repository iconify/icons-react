import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3tfl8wit.css';
import '../../css/y/y90dznhox.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/v/v6gj7fbjk.css';
import '../../css/j/jzt1whpcm.css';
import '../../css/o/o4_5-ju6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l3tfl8wit"/><path class="y90dznhox"/><path class="nlfqqub6j"/><path class="v6gj7fbjk"/><path class="jzt1whpcm"/><path class="o4_5-ju6b"/></g>`,
		"fallback": "fmicon:wallet-remove",
	});
}

export default Component;
