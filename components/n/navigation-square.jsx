import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pb7wkgbki.css';
import '../../css/z/zphtckb1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="pb7wkgbki"/><path class="zphtckb1h"/></g>`,
		"fallback": "biskit:navigation-square",
	});
}

export default Component;
