import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kauca5beq.css';
import '../../css/r/reb-b7b5v.css';
import '../../css/b/bpfzoc5kx.css';
import '../../css/a/aer5te23u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="kauca5beq"/><path class="reb-b7b5v"/><path class="bpfzoc5kx"/><path class="aer5te23u"/></g>`,
		"fallback": "biskit:more-circle",
	});
}

export default Component;
