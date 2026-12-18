import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gofy04-hp.css';
import '../../css/d/dh9pp7bpz.css';
import '../../css/n/nn_blf4fg.css';
import '../../css/x/xp8_f49ct.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="gofy04-hp"/><path class="dh9pp7bpz"/><path class="nn_blf4fg"/><path class="xp8_f49ct"/><path class="sul8xtbfm"/></g>`,
		"fallback": "biskit:hashtag-square",
	});
}

export default Component;
