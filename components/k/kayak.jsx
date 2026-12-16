import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jzsxg-bbi.css';
import '../../css/d/d7fw57bfa.css';
import '../../css/g/gnc6-8zej.css';
import '../../css/n/nqbpn9buw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jzsxg-bbi"/><path class="d7fw57bfa"/><circle class="gnc6-8zej"/><path class="nqbpn9buw wm-a"/></g>`,
		"fallback": "withicons:kayak",
	});
}

export default Component;
