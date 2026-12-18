import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kauca5beq.css';
import '../../css/c/ce71m_l8y.css';
import '../../css/a/aea1j2vnj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="kauca5beq"/><path class="ce71m_l8y"/><path class="aea1j2vnj"/></g>`,
		"fallback": "biskit:info-circle",
	});
}

export default Component;
