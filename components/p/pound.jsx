import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/s/s4ped0bhn.css';
import '../../css/r/rze5fg3-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="s4ped0bhn"/><path class="rze5fg3-f"/></g>`,
		"fallback": "biskit:pound",
	});
}

export default Component;
