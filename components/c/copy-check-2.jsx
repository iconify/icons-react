import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hhua-gz3s.css';
import '../../css/f/fsn1tzu7m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="hhua-gz3s"/><path class="fsn1tzu7m"/></g>`,
		"fallback": "biskit:copy-check-2",
	});
}

export default Component;
