import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wo2mc-qtj.css';
import '../../css/f/foeba-ltm.css';
import '../../css/m/m5e_o3bib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wo2mc-qtj"/><path class="foeba-ltm"/><path class="m5e_o3bib"/></g>`,
		"fallback": "hugeicons:mail-receive-01",
	});
}

export default Component;
