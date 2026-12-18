import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/s0nimabca.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/r/rbwncubek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="s0nimabca"/><path class="fowo-6w1j"/><path class="rbwncubek"/></g>`,
		"fallback": "biskit:collapse-right",
	});
}

export default Component;
