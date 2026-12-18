import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/u/u3jht_psz.css';
import '../../css/m/m70azxdco.css';
import '../../css/g/gyecphbov.css';
import '../../css/s/sc3tz8bgw.css';
import '../../css/w/wpdjnabrh.css';
import '../../css/a/a1zvl31ma.css';
import '../../css/a/ai_cx--yh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="u3jht_psz"/><path class="m70azxdco"/><path class="gyecphbov"/><path class="sc3tz8bgw"/><path class="wpdjnabrh"/><path class="a1zvl31ma"/><path class="ai_cx--yh"/></g>`,
		"fallback": "biskit:confetti",
	});
}

export default Component;
