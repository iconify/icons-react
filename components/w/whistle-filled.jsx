import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/tik2n_qew.css';
import '../../css/f/f22zuxqay.css';
import '../../css/s/s5b5n8w3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGGyYsfdTs" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tik2n_qew"/></mask><g mask="url(#SVGGyYsfdTs)"><path class="f22zuxqay"/><path class="s5b5n8w3s"/></g></g>`,
		"fallback": "kineticons:whistle-filled",
	});
}

export default Component;
