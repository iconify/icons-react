import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtzp7rbiy.css';
import '../../css/i/i1t46rt8z.css';
import '../../css/s/sgkgbql0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jtzp7rbiy"/><circle class="i1t46rt8z"/><circle class="sgkgbql0n"/></g>`,
		"fallback": "nodo:doorbell",
	});
}

export default Component;
