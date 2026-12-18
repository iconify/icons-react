import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/a/aqcva-bqg.css';
import '../../css/r/rovyttbna.css';
import '../../css/f/frfd0qbqw.css';
import '../../css/j/jdzakjrlb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="aqcva-bqg"/><path class="rovyttbna"/><path class="frfd0qbqw"/><path class="jdzakjrlb"/></g>`,
		"fallback": "biskit:mirroring-screen",
	});
}

export default Component;
