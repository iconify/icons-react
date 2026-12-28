import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m2pceb8ns.css';
import '../../css/n/ns3xg-_5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m2pceb8ns"/><path class="ns3xg-_5f"/></g>`,
		"fallback": "vadivam:camera-off",
	});
}

export default Component;
