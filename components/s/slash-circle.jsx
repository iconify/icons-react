import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/d/dga_6ccia.css';
import '../../css/g/gf5uuye5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="dga_6ccia"/><path class="gf5uuye5p"/></g>`,
		"fallback": "biskit:slash-circle",
	});
}

export default Component;
