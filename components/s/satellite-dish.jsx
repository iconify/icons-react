import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gfhkl_ukv.css';
import '../../css/f/fatgg4bdg.css';
import '../../css/k/kwux-3lqf.css';
import '../../css/y/y8zc8bbff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gfhkl_ukv"/><path class="fatgg4bdg"/><path class="kwux-3lqf"/><path class="y8zc8bbff"/></g>`,
		"fallback": "kubai-line:satellite-dish",
	});
}

export default Component;
