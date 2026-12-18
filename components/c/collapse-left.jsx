import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/efjl3-b7x.css';
import '../../css/d/dk9kf9mrw.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="efjl3-b7x"/><path class="dk9kf9mrw"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:collapse-left",
	});
}

export default Component;
