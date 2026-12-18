import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/i/ifbg6hbmw.css';
import '../../css/i/i5ah86btu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrfkiabvu"/><path class="ifbg6hbmw"/><circle class="i5ah86btu"/></g>`,
		"fallback": "nodo:folder-image",
	});
}

export default Component;
