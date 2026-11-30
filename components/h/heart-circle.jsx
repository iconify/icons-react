import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/q/q-mhogb-d.css';
import '../../css/t/tkzsmqbgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="q-mhogb-d"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="tkzsmqbgg"/></g>`,
		"fallback": "kubai-line:heart-circle",
	});
}

export default Component;
